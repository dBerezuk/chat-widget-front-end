import { z } from 'zod'

import { MAX_STATISTICS_DAYS } from '@/constants'

import { getReportDays } from './report-range.util'

export const reportRangeSchema = z
	.object({
		from: z.iso.date({ error: 'Enter a valid start date' }),
		to: z.iso.date({ error: 'Enter a valid end date' })
	})
	.superRefine((range, context) => {
		const days = getReportDays(range)

		if (days < 1 || days > MAX_STATISTICS_DAYS) {
			context.addIssue({
				code: 'custom',
				path: ['to'],
				message:
					days < 1
						? 'End date must be on or after start date'
						: `Select a period of up to ${MAX_STATISTICS_DAYS} days`
			})
		}
	})
