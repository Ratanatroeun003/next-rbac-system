'use server'
import { requireSuperAdmin } from "@/lib/auth-helper";
import { ChangePasswordInput, changePasswordSchema, CreateUserInput, createUserSchema } from "../schemas/user";
import { prisma } from "@/lib/prisma";
import { changeUserPassword, disableUser, enableUser } from "@/lib/revoke-token";
import { hash } from "bcryptjs";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { auth } from "@/lib/auth";

export async function create(data: CreateUserInput) {
    await requireSuperAdmin();
    try {
        const validated = createUserSchema.safeParse(data);
        if (!validated.success) {
            return { error: validated.error.issues[0]?.message ?? 'Invalid input.' };
        }
        const { username, password, storeId } = validated.data;
        const userExist = await prisma.user.findUnique({ where: { username } });
        if (userExist) return { error: 'Username is already taken.' };
        const hashedPassword = await hash(password, 10);
        try {
            await prisma.user.create({
                data: {
                    username,
                    password: hashedPassword,
                    storeId: storeId
                },
            });
        }
        catch (err) {
            if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
                return { error: 'Username is already taken.' };
            }
            throw err;
        }
        return { success: 'User created successfully!' };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to create user.' };
    }
}

export async function changePassword(userId: string, data: ChangePasswordInput) {
    await requireSuperAdmin();
    try {
        const parsed = changePasswordSchema.safeParse(data);
        if (!parsed.success) {
            return { error: parsed.error.issues[0].message }
        }
        const { password } = parsed.data
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true },
        });
        if (!user) {
            return { error: 'រកមិនឃើញអ្នកប្រើប្រាស់' };
        }
        const hashedPassword = await hash(password, 10);
        await changeUserPassword(userId, hashedPassword);
        return { success: 'បានប្តូរពាក្យសម្ងាត់ដោយជោគជ័យ' };
    } catch (error) {
        console.error('Change password error:', error);
        return { error: 'ទិន្នន័យមិនត្រឹមត្រូវ ឬមានបញ្ហាកើតឡើង' };
    }
}
export async function toggleUserDisabled(id: string, disabled: boolean) {
    const me = await requireSuperAdmin()
    if (me.id === id && disabled) return { error: 'អ្នកមិនអាចបិទគណនីរបស់ខ្លួនឯងបានទេ។' }
    try {
        if (disabled) {
            await disableUser(id)
        }
        else {
            await enableUser(id)
        }
        return { success: disabled ? 'បានបិទគណនី' : 'បានបើកគណនី' }
    } catch (error) {
        console.log(error)
        return { error: 'មានបញ្ហាក្នុងការតភ្ជាប់។ សូមព្យាយាមម្តងទៀត។' };
    }
}
export async function changeUserStore(targetUserId: string, nextStoreId: string) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return { error: 'សូមចូលគណនីជាមុនសិន។' };
        }

        if (!nextStoreId) {
            return { error: 'សូមជ្រើសរើសហាងឱ្យបានត្រឹមត្រូវ។' };
        }
        const targetUser = await prisma.user.findUnique({
            where: { id: targetUserId },
            select: { id: true, storeId: true, role: true },
        });

        if (!targetUser) {
            return { error: 'រកមិនឃើញគណនីអ្នកប្រើប្រាស់ទេ។' };
        }

        if (targetUser.storeId === nextStoreId) {
            return { success: 'ហាងមិនមានការផ្លាស់ប្តូរទេ។' };
        }
        const store = await prisma.store.findUnique({
            where: { id: nextStoreId },
            select: { id: true },
        });

        if (!store) {
            return { error: 'រកមិនឃើញហាងដែលបានជ្រើសរើសទេ។' };
        }
        await prisma.user.update({
            where: { id: targetUserId },
            data: { storeId: nextStoreId },
        });
        return { success: 'បានប្តូរហាងដោយជោគជ័យ។' };
    } catch (error) {
        console.error('changeUserStore error:', error);
        return { error: 'មិនអាចប្តូរហាងបានទេ។ សូមព្យាយាមម្តងទៀត។' };
    }
}