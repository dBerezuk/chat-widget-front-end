import { z } from 'zod'

export const nameSchema = z.string().trim().min(1, 'Enter your name').max(100)

export const passwordSchema = z
	.string()
	.min(8, 'Use at least 8 characters')
	.max(128, 'Use no more than 128 characters')
