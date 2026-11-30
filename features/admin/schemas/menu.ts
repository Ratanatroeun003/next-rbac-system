
import { z } from 'zod';
export const menuSchema = z.object({
    name: z
        .string().trim().min(1, 'Name is required.').max(100, 'Name is too long.'),
    description: z
        .string().trim().max(500, 'Description is too long.'),
    price: z
        .number({ error: 'Please enter a valid price.' })
        .positive('Price must be greater than 0')
        .max(99999.99, 'Price is too high.')
        .refine((v) => Math.round(v * 100) / 100 === v, 'Max 2 decimal places.'),
    imageUrl: z
        .url({
            protocol: /^https$/,
            hostname: /^res\.cloudinary\.com$/,
            error: 'Invalid image URL.',
        }),
    imagePublicId: z.string().trim().min(1, 'Image Public ID is required.').max(255),
    categoryId: z.string().min(1, 'Please select a category'),
});
export type MenuInput = z.infer<typeof menuSchema>;

export const updateSchema = menuSchema.extend({
    isAvailable: z.boolean(),
})
export type UpdateMenuInput = z.infer<typeof updateSchema>