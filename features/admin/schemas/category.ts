import { z } from 'zod';

export const categorySchema = z.object({
    name: z.string().min(1, 'Category name is required').max(50, 'Name is too long'),
    storeId: z.string().optional(), // Optional storeId for SUPER_ADMIN
});

export type CategoryInput = z.infer<typeof categorySchema>;