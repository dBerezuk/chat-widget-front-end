import { z } from 'zod'

import { TOKEN_REGEX } from '@/constants'
import { emailSchema, nameSchema, passwordSchema } from '@/schemas'
import type { TAuthMode } from '@/types'

const confirmPasswordSchema = z.string().min(1, 'Confirm your password')

export const tokenSchema = z
	.string()
	.regex(TOKEN_REGEX, 'This reset link is invalid. Request a new one.')

const baseFormSchema = z.object({
	firstName: z.string(),
	lastName: z.string(),
	email: z.string(),
	password: z.string(),
	confirmPassword: z.string(),
	token: z.string()
})

const loginSchema = baseFormSchema.extend({
	email: emailSchema,
	password: passwordSchema
})

const registerSchema = loginSchema.extend({
	firstName: nameSchema,
	lastName: nameSchema,
	confirmPassword: confirmPasswordSchema
})

const forgotPasswordSchema = baseFormSchema.extend({ email: emailSchema })

const resetPasswordSchema = baseFormSchema.extend({
	password: passwordSchema,
	confirmPassword: confirmPasswordSchema,
	token: tokenSchema
})

const AUTH_SCHEMAS = {
	login: loginSchema,
	register: registerSchema,
	'forgot-password': forgotPasswordSchema,
	'reset-password': resetPasswordSchema
}

export function getAuthSchema(mode: TAuthMode) {
	return AUTH_SCHEMAS[mode].refine(
		values =>
			!values.confirmPassword || values.password === values.confirmPassword,
		{ message: 'Passwords do not match', path: ['confirmPassword'] }
	)
}

export type TAuthFormValues = z.infer<typeof baseFormSchema>
