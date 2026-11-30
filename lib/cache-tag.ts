
export const TAGS = {
    stores: 'stores',
    users: 'users',
    categories: 'categories',
    menus: 'menus',

    store: (slug: string) => `store:${slug}`
} as const;