
import { prisma } from '@/lib/prisma';
export async function revokeUserTokens(userId: string) {
    return prisma.user.update({
        where: { id: userId },
        data: { tokenVersion: { increment: 1 } },
    });
}
export async function changeUserStore(userId: string, storeId: string) {
    await prisma.user.update({
        where: { id: userId },
        data: { storeId, tokenVersion: { increment: 1 } },
    });
}
export async function disableUser(userId: string) {
    return prisma.user.update({
        where: { id: userId },
        data: {
            disabled: true,
            tokenVersion: { increment: 1 },
        },
    });
}
export async function enableUser(userId: string) {
    return prisma.user.update({
        where: { id: userId },
        data: { disabled: false },
    });
}
export async function changeUserPassword(
    userId: string,
    hashedPassword: string
) {
    return prisma.user.update({
        where: { id: userId },
        data: {
            password: hashedPassword,
            tokenVersion: { increment: 1 },
        },
    });
}
export async function disableStoreAndRevokeAdmins(storeId: string) {
    return prisma.$transaction([
        prisma.store.update({
            where: { id: storeId },
            data: { isActive: false },
        }),
        prisma.user.updateMany({
            where: { storeId, role: 'ADMIN' },
            data: { tokenVersion: { increment: 1 } },
        }),
    ]);
}
export async function enableStore(storeId: string) {
    return prisma.store.update({
        where: { id: storeId },
        data: { isActive: true },
    });
}