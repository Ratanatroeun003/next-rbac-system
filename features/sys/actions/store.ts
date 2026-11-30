'use server';

import { prisma } from '@/lib/prisma';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { revalidateTag } from 'next/cache';
import { TAGS } from '@/lib/cache-tag';
import { cloudinary } from '@/lib/cloudinary';
import { CreateStoreInput, createStoreSchema, UpdateStoreInput, updateStoreSchema } from '../schemas/store';
import { disableStoreAndRevokeAdmins, enableStore } from '@/lib/revoke-token';
export async function create(data: CreateStoreInput) {
    await requireSuperAdmin();
    try {
        const validated = createStoreSchema.safeParse(data);
        if (!validated.success) return { error: 'Invalid input data.' };
        const { name, slug, logoUrl, logoId } = validated.data;
        const existingStore = await prisma.store.findUnique({ where: { slug } });
        if (existingStore) return { error: 'Store slug is already taken.' };
        try {
            await prisma.store.create({
                data: {
                    name,
                    slug,
                    logoUrl: logoUrl || null,
                    logoId: logoId || null,
                },
            })
        } catch (err) {
            if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
                return { error: 'Store slug is already taken.' };
            }
            throw err;
        }
        if (logoId) {
            try {
                await cloudinary.uploader.remove_tag('temp_upload', [logoId]);
            } catch (error) {
                console.error('Failed to remove temp tag:', error);
            }
        }
        revalidateTag(TAGS.stores, 'max')
        return { success: 'Store created successfully!' };
    } catch (error) {
        console.error('Create store error:', error);
        return { error: 'Failed to create store.' };
    }
}

export async function update(id: string, data: UpdateStoreInput) {
    await requireSuperAdmin();
    try {
        const validated = updateStoreSchema.safeParse(data);
        if (!validated.success) return { error: 'Invalid input data.' };
        const { name, logoUrl, logoId } = validated.data;
        const existingStore = await prisma.store.findUnique({ where: { id }, select: { slug: true, logoId: true } });
        if (!existingStore) return { error: 'Store not found.' };
        try {
            await prisma.store.update({
                where: { id },
                data: {
                    name,
                    logoUrl: logoUrl || null,
                    logoId: logoId || null,
                },
            });
        }
        catch (err) {
            if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
                return { error: 'Store slug is already taken.' };
            }
            throw err;
        }
        if (existingStore.logoId && existingStore.logoId !== logoId) {
            try {
                await cloudinary.uploader.destroy(existingStore.logoId);
            } catch (error) {
                console.error('Failed to delete old logo:', error);
            }
        }
        if (logoId) {
            try {
                await cloudinary.uploader.remove_tag('temp_upload', [logoId]);
            } catch (error) {
                console.error('Failed to remove temp tag:', error);
            }
        }
        revalidateTag(TAGS.stores, 'max')
        revalidateTag(TAGS.store(existingStore.slug), 'max')
        return { success: 'Store updated successfully!' };
    } catch (error) {
        console.error('Update store error:', error);
        return { error: 'Failed to update store.' };
    }
}

export async function toggleStoreStatusAction(
    storeId: string,
    isActive: boolean
) {
    await requireSuperAdmin();
    try {
        const store = await prisma.store.findUnique({
            where: { id: storeId },
            select: { id: true, slug: true },
        });
        if (!store) {
            return { error: 'Store not found' };
        }
        if (isActive) {
            await enableStore(storeId);
        } else {
            await disableStoreAndRevokeAdmins(storeId);
        }
        revalidateTag(TAGS.stores, 'max')
        revalidateTag(TAGS.store(store.slug), 'max')
        return { success: 'Status updated successfully.' };
    } catch (error) {
        console.error('Toggle store status error:', error);
        return { error: 'Failed to update store status.' };
    }
}