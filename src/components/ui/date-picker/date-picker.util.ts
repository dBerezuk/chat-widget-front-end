import dayjs, { type Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)

export function parseDate(value?: string) {
	const date = dayjs.utc(value || '')

	return value && date.isValid() && date.format('YYYY-MM-DD') === value
		? date
		: undefined
}

export function isDateDisabled(date: Dayjs, min?: Dayjs, max?: Dayjs) {
	return Boolean(
		(min && date.isBefore(min, 'day')) || (max && date.isAfter(max, 'day'))
	)
}

export function clampDate(date: Dayjs, min?: Dayjs, max?: Dayjs) {
	if (min && date.isBefore(min, 'day')) return min
	if (max && date.isAfter(max, 'day')) return max

	return date
}

export function getMonthDays(date: Dayjs) {
	const first = date.startOf('month')
	const start = first.subtract((first.day() + 6) % 7, 'day')

	return Array.from({ length: 42 }, (_, index) => start.add(index, 'day'))
}
