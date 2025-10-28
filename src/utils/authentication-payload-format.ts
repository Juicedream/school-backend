import z from 'zod'

export const login = z.object({
    username: z.string().min(4, 'Username is required'),
    password: z.string().min(6, 'Password is required')
})