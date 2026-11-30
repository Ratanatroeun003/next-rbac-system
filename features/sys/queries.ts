import { prisma } from "@/lib/prisma"

export const getCount = async () => {
    const [storeCount, userCount, categoryCount, menuItemCount] = await prisma.$transaction([
        prisma.store.count(),
        prisma.user.count(),
        prisma.category.count(),
        prisma.menuItem.count(),
    ]);

    return {
        stores: storeCount,
        users: userCount,
        categories: categoryCount,
        menuItems: menuItemCount,
    };
};
export const getRecent = async (limit: number) => {
    const stores = await prisma.store.findMany({
        orderBy: { createdAt: 'desc' },
        ...(limit ? { take: limit } : {}),
        select: {
            name: true,
            isActive: true,
            createdAt: true,
            users: {
                select: {
                    username: true
                }
            }
        }

    })
    return stores
}


export const getStoreList = async (limit?: number) => {
    const stores = await prisma.store.findMany({
        ...(limit ? { take: limit } : {}),
        orderBy: { createdAt: 'desc' },
    });
    return stores
}
export type StoreListData = NonNullable<Awaited<ReturnType<typeof getStoreList>>>

export const getStorDetail = async (id: string) => {
    const store = await prisma.store.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            slug: true,
            logoUrl: true,
            createdAt: true,
            updatedAt: true,
            isActive: true,
            _count: { select: { users: true, menuItems: true, categories: true } }
        }

    })
    return store
}
export type StoreDetailData = NonNullable<Awaited<ReturnType<typeof getStorDetail>>>


export const getStoreById = async (id: string) => {
    const store = await prisma.store.findUnique({
        where: { id },
        select: {
            name: true,
            logoUrl: true,
            logoId: true
        }
    })
    return store;
}
export type storeByIdData = NonNullable<Awaited<ReturnType<typeof getStoreById>>>

export const getUserList = async (limit?: number) => {
    const users = await prisma.user.findMany({
        ...(limit ? { take: limit } : {}),
        orderBy: { createdAt: 'desc' },
    });
    return users;
}
export type UserListData = Awaited<ReturnType<typeof getUserList>>

export const getStoreSelect = async () => {
    const stores = await prisma.store.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            name: true
        }
    })
    return stores
}
export type StoreSelectData = Awaited<ReturnType<typeof getStoreSelect>>


export async function getUserDetail(id: string) {
    const user = await prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            username: true,
            role: true,
            createdAt: true,
            disabled: true,
            storeId: true,
            store: {
                select: { name: true }
            }
        }
    });
    return user
}
export type UserDetailData = NonNullable<Awaited<ReturnType<typeof getUserDetail>>>