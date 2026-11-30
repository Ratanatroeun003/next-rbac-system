import { z } from 'zod';
const COMMON_PASSWORDS = [
    '12345678', '123456789', 'password', 'password1', 'password123',
    'admin123', 'qwerty123', 'iloveyou', '11111111', 'abc12345',
];
export const passwordSchema = z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(256, { message: 'Password is too long(max 256)' })
    .refine(
        (p) => new TextEncoder().encode(p).length <= 72,
        'Password is too long (max 72 bytes)'
    )
    .regex(/[a-zA-Z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .refine(
        (p) => !COMMON_PASSWORDS.includes(p.toLowerCase()),
        'Password is too common'
    );
export const usernameSchema = z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(50, 'Username must be at most 50 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username must be alphanumeric or underscore')
export const roleSchema = z
    .enum(['ADMIN'], { message: 'Please select role' })
export const storeIdSchema = z
    .string()
    .min(1, 'Please select store')

export const createUserSchema = z.object({
    username: usernameSchema,
    password: passwordSchema,
    role: roleSchema,
    storeId: storeIdSchema
})
export const changePasswordSchema = z
    .object({
        password: passwordSchema,
        confirmPassword: z.string().min(1, 'Please confirm your password')
    })
    .refine((c) => c.password === c.confirmPassword, { message: 'Password dose not match', path: ['confirmPassword'] })


export type CreateUserInput = z.infer<typeof createUserSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>