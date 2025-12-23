import * as z from 'zod'

export const userSignInValidation = z.object({
  email: z
    .string()
    .trim()
    .min(1, { error: 'Email is required' })
    .pipe(
      z.email({
        error: 'Invalid email',
      })
    ),
  password: z
    .string()
    .min(1, { error: 'Password is required' })
    .min(8, { error: 'Password must be 8+ characters' }),
})

export const userSignUpValidation = z
  .object({
    name: z
      .string()
      .min(1, { error: 'Username is required' })
      .max(50, { error: 'Username must be less than 50 characters' }),
    email: z
      .string()
      .trim()
      .min(1, { error: 'Email is required' })
      .pipe(
        z.email({
          error: 'Invalid email',
        })
      ),
    password: z
      .string()
      .min(1, { error: 'Password is required' })
      .min(8, { error: 'Password must be 8+ characters' }),
    confirmPassword: z.string().min(1, { error: 'Password confirmation is required' }),
  })
  .refine(data => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })

export const userUpdateValidation = z.object({
  name: z
    .string()
    .min(1, { error: 'Username is required' })
    .max(50, { error: 'Username must be less than 50 characters' }),
})

export const changePasswordValidation = z
  .object({
    oldPassword: z
      .string()
      .min(1, { error: 'Old password is required' })
      .min(8, { error: 'Old password must be 8+ characters' }),
    newPassword: z
      .string()
      .min(1, { error: 'New password is required' })
      .min(8, { error: 'New password must be 8+ characters' }),
    confirmPassword: z.string().min(1, { error: 'Password confirmation is required' }),
  })
  .refine(data => data.oldPassword !== data.newPassword, {
    path: ['newPassword'],
    message: 'New passwords must differ from old',
  })
  .refine(data => data.newPassword === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  })
