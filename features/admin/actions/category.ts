'use server';

import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth-helper';
import { categorySchema, type CategoryInput } from '@/features/admin/schemas/category';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library.js'
import { revalidateCategory } from '@/lib/revalidate';
import { MAX_CATEGORIES } from '@/lib/constants';
export async function create(data: CategoryInput) {
    const user = await requireAdmin()
    try {
        const validated = categorySchema.safeParse(data);
        if (!validated.success) {
            return { error: validated.error.issues[0].message };
        }
        const categoryCount = await prisma.category.count({ where: { storeId: user.storeId } })
        if (categoryCount >= MAX_CATEGORIES) {
            return { error: `អ្នកបានឈានដល់ដែនកំណត់ហើយ! អ្នកអាចបង្កើតប្រភេទបានត្រឹមតែ ${MAX_CATEGORIES} ប៉ុណ្ណោះ។` }
        }
        const existingCategory = await prisma.category.findFirst({
            where: {
                name: validated.data.name,
                storeId: user.storeId,
            },
            select: { id: true }
        });
        if (existingCategory) {
            return { error: 'Category already exists' };
        }
        await prisma.category.create({
            data: {
                name: validated.data.name,
                storeId: user.storeId,
            },
        });
        revalidateCategory()
        return { success: 'Successfully created category' };
    } catch (error) {
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
            return { error: 'Category already exists' }
        }
        console.error('Error creating category:', error);
        return { error: 'Failed to create category' };
    }
}
export async function update(id: string, data: CategoryInput) {
    const user = await requireAdmin();
    try {
        const validated = categorySchema.safeParse(data);
        if (!validated.success) {
            return { error: 'Invalid input.' };
        }
        const existingCategory = await prisma.category.findFirst({
            where: { id, storeId: user.storeId },
        });
        if (!existingCategory) {
            return { error: 'Category not found' };
        }
        if (existingCategory.name !== validated.data.name) {
            const cateExist = await prisma.category.findFirst({
                where: {
                    name: validated.data.name,
                    storeId: existingCategory.storeId,
                    NOT: { id },
                },
            });
            if (cateExist) {
                return { error: 'Category name already exists for this store.' };
            }
        }
        await prisma.category.update({
            where: { id },
            data: {
                name: validated.data.name,
            },
        });
        revalidateCategory()
        return { success: 'Category updated successfully!' };
    } catch (error) {
        console.error('Failed to update category:', error);
        return { error: 'There was a problem updating the category.' };
    }
}

export async function remove(id: string) {
    const user = await requireAdmin();
    try {
        const existingCategory = await prisma.category.findFirst({
            where: { id, storeId: user.storeId },
            include: { _count: { select: { menuItems: true } } }
        });
        if (!existingCategory) {
            return { error: 'Category not found.' };
        }
        if (existingCategory._count.menuItems > 0) {
            return { error: `Cannot delete category with ${existingCategory._count.menuItems} associated menu items.` };
        }
        await prisma.category.delete({
            where: {
                id
            },
        });
        revalidateCategory()
        return { success: 'Category deleted successfully!' };
    } catch (error) {
        console.error('Failed to delete category:', error);
        return { error: 'There was a problem deleting the category.' };
    }
}