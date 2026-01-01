import z from 'zod';

export const userSchema=z.object({
    firstName: z.string().optional(),
    lastName:z.string().optional(),
    email:z.email(),
    userName:z.string(),
    password:z.string().min(6),
    role: z.enum(["user", "admin"]).default("user"),
});

export type UserType=z.infer<typeof userSchema>;