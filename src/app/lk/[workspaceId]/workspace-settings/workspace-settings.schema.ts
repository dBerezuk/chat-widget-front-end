import { z } from 'zod'

import { workspaceSchema } from '@/schemas'

export const workspaceSettingsSchema = workspaceSchema.extend({
	description: z.string().trim()
})

export type TWorkspaceSettingsForm = z.infer<typeof workspaceSettingsSchema>
