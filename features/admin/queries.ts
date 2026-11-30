import { prisma } from '@/lib/prisma';

export const getStoreOverView = async (storeId: string) => {
    const store = await prisma.store.findUnique({
        where: { id: storeId },

        select: {
            menuItems: {
                take: 5,
                orderBy: { createdAt: 'desc' },
                select: { name: true },
            },
            categories: {
                take: 5,
                orderBy: { createdAt: 'desc' },
                select: { name: true }
            },
            users: {
                take: 5,
                orderBy: { createdAt: 'desc' },
                select: { username: true }
            },
            _count: { select: { menuItems: true, users: true, categories: true } },
        },
    });
    return store
};
export type OverviewData = NonNullable<Awaited<ReturnType<typeof getStoreOverView>>>
export const getMenuList = async (storeId: string) => {
    const menu = await prisma.menuItem.findMany({
        where: { storeId },
        select: {
            id: true,
            name: true,
            description: true,
            price: true,
            imageUrl: true,
            isAvailable: true,
            category: { select: { name: true } }
        },
        orderBy: { name: 'asc' },
    });
    return menu.map((item) => ({ ...item, price: Number(item.price) }));
}
export type MenuListData = NonNullable<Awaited<ReturnType<typeof getMenuList>>>

export const getCateSelect = async (storeId: string) => {
    return prisma.category.findMany({
        where: { storeId },
        select: { id: true, name: true },
        orderBy: { name: 'asc' },
    });
}
export type CateSelectData = Awaited<ReturnType<typeof getCateSelect>>

export const getMenuById = async (id: string, storeId: string) => {
    const menu = await prisma.menuItem.findUnique({
        where: { id, storeId },
        select: {
            id: true,
            name: true,
            price: true,
            imageUrl: true,
            imagePublicId: true,
            description: true,
            isAvailable: true,
            categoryId: true
        }
    })
    if (!menu) return null
    return ({ ...menu, price: Number(menu.price) })
}
export type MenuByIdData = NonNullable<Awaited<ReturnType<typeof getMenuById>>>

export const getCateList = async (storeId: string) => {
    const cate = await prisma.category.findMany({
        where: { storeId },
        orderBy: { createdAt: 'desc' },
        select: { name: true, id: true, createdAt: true }
    })
    return cate
}

export type CateListData = NonNullable<Awaited<ReturnType<typeof getCateList>>>


export async function getCateById(
    id: string,
    storeId: string
) {
    const category = await prisma.category.findUnique({
        where: { id, storeId: storeId },
        select: { id: true, name: true, storeId: true, createdAt: true },
    });
    return category;
}
export type CateByIdData = NonNullable<Awaited<ReturnType<typeof getCateById>>>