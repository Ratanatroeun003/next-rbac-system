import { z } from 'zod';

export const createStoreSchema = z.object({
    name: z
        .string()
        .min(2, 'Store name must be at least 2 characters')
        .max(100, 'Store name must be at most 100 characters'),
    slug: z
        .string()
        .min(2, 'Slug must be at least 2 characters')
        .max(100, 'Slug must be at most 100 characters')
        .regex(
            /^[a-z0-9-]+$/,
            'Slug must be lowercase letters, numbers, or hyphens',
        ),
    logoUrl: z
        .string()
        .url('Logo must be a valid URL')
        .optional()
        .or(z.literal('')),
    logoId: z.string().optional(),
})

export type CreateStoreInput = z.infer<typeof createStoreSchema>

export const updateStoreSchema = createStoreSchema.omit(
    { slug: true }
)
export type UpdateStoreInput = z.infer<typeof updateStoreSchema>