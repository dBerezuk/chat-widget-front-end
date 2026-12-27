import { z } from 'zod'

import { TIME_REGEX } from '@/constants'
import { EWeekDay } from '@/types'

export const workingHoursSchema = z.object({
	startTime: z.string().regex(TIME_REGEX, 'Choose a valid start time'),
	endTime: z.string().regex(TIME_REGEX, 'Choose a valid end time'),
	daysOff: z.array(z.enum(EWeekDay))
})

export type TWorkingHoursForm = z.infer<typeof workingHoursSchema>
