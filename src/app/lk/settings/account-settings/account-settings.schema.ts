import { z } from 'zod'

import { emailSchema, nameSchema, passwordSchema } from '@/schemas'

export const accountSettingsSchema = z.object({
	firstName: nameSchema,
	lastName: nameSchema,
	email: emailSchema,
	password: z.union([z.literal(''), passwordSchema])
})

export type TAccountSettingsForm = z.infer<typeof accountSettingsSchema>
