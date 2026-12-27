import { z } from 'zod'

export const workspaceSchema = z.object({
	title: z.string().trim().min(1, 'Enter a workspace name')
})
