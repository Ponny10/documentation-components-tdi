import z from 'zod';

export const loginSchema = z.object({
    user: z.string().min(1, 'Usuario requerido'),
    password: z.string().min(5, 'La contraseña debe tener al menos 6 carácteres'),
});

export type _SchemaLogin = z.infer<typeof loginSchema>;
