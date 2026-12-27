import { z } from 'zod'

import { EChatLanguage } from '@/types'

export const languageSchema = z.object({
	chatLanguage: z.enum(EChatLanguage)
})

export type TLanguageForm = z.infer<typeof languageSchema>
