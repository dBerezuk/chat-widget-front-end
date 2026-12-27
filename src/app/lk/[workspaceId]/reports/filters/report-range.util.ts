import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'

import { DEFAULT_STATISTICS_DAYS } from '@/constants'
import type { TReportDateRange } from '@/types'

dayjs.extend(utc)

export function getReportDays({ from, to }: TReportDateRange) {
	return (
		dayjs.utc(to).startOf('day').diff(dayjs.utc(from).startOf('day'), 'day') + 1
	)
}

export function getDefaultReportRange(): TReportDateRange {
	const today = dayjs.utc().startOf('day')

	return {
		from: today
			.subtract(DEFAULT_STATISTICS_DAYS - 1, 'day')
			.format('YYYY-MM-DD'),
		to: today.format('YYYY-MM-DD')
	}
}
