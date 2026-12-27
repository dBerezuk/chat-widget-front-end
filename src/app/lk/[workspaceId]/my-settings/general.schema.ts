import { z } from 'zod'

export const generalSettingsSchema = z.object({
	isAcceptingChats: z.boolean()
})

export type TGeneralSettingsForm = z.infer<typeof generalSettingsSchema>
