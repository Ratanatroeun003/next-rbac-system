
import { prisma } from '@/lib/prisma';
import { cacheTag, cacheLife } from "next/cache";
import { TAGS } from "@/lib/cache-tag";
export const getStoreList = async () => {
    'use cache';
    cacheLife('max');
    cacheTag(TAGS.stores);

    const stores = await prisma.store.findMany({
        where: { isActive: true },
        orderBy: { createdAt: 'desc' },
        select: {
            name: true,
            slug: true,
            logoUrl: true
        }
    });
    return stores;
}
export type StoreListData = Awaited<ReturnType<typeof getStoreList>>

export const getStoreBySlug = async (slug: string) => {
    'use cache'
    cacheLife('max')
    cacheTag(TAGS.store(slug))
    const store = await prisma.store.findUnique({
        where: { slug, isActive: true },
        select: {
            name: true,
            logoUrl: true,
            menuItems: {
                where: { isAvailable: true },
                orderBy: { createdAt: 'desc' },
                select:
                {
                    name: true,
                    price: true,
                    imageUrl: true,
                    description: true,
                    categoryId: true,
                    category: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                }
            }
        }

    })
    if (!store) return null
    return {
        ...store,
        menuItems: store.menuItems.map((m) => ({ ...m, price: Number(m.price) }))
    }
}
export type StoreMenuData = NonNullable<
    Awaited<ReturnType<typeof getStoreBySlug>>
>;

export type PublicMenuList = StoreMenuData['menuItems'];
export type MenuListData = PublicMenuList[number];