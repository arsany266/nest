import { z } from 'zod';

export const addUserSchema = {
  body: z
    .strictObject({
      name: z.string({ error: 'name not found' }).min(3).max(50),
      email: z
        .string({ error: 'email not found' })
        .email({ error: 'email must be a valid email address' }),
      password: z
        .string({ error: 'password not found' })
        .min(6, { error: 'password must be at least 6 characters long' })
        .max(50, { error: 'password must be at most 50 characters long' }),
      phone: z
        .string({ error: 'phone not found' })
        .min(10, { error: 'phone must be at least 10 characters long' })
        .max(15, { error: 'phone must be at most 15 characters long' }),
      confirmPassword: z
        .string({ error: 'confirm password not found' })
        .min(6, {
          error: 'confirm password must be at least 6 characters long',
        })
        .max(50, {
          error: 'confirm password must be at most 50 characters long',
        }),
      age: z
        .number({ error: 'age not found' })
        .min(18, { error: 'age must be at least 18' })
        .max(100, { error: 'age must be at most 100' }),
      gender: z.string({ error: 'gender not found' }),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: 'custom',
          message: 'password and confirm password must be the same',
          path: ['confirmPassword'],
        });
      }
    }),
};
