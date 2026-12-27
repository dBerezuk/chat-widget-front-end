import type { Dayjs } from 'dayjs'

import type { TCalendarView } from '../date-picker.types'

export function getCalendarOptions(
	date: Dayjs,
	view: TCalendarView,
	yearStart: number,
	min?: Dayjs,
	max?: Dayjs
) {
	const isMonths = view === 'months'
	const period = isMonths ? 'month' : 'year'

	return Array.from({ length: 12 }, (_, index) => {
		const value = isMonths ? index : yearStart + index
		const day = isMonths ? date.month(value) : date.year(value)

		return {
			label: isMonths ? day.format('MMM') : String(value),
			value,
			disabled: Boolean(
				(min && day.endOf(period).isBefore(min, 'day')) ||
				(max && day.startOf(period).isAfter(max, 'day'))
			)
		}
	})
}

export function getAdjacentPeriod(
	date: Dayjs,
	view: TCalendarView,
	direction: number
) {
	switch (view) {
		case 'days':
			return date.add(direction, 'month')
		case 'months':
			return date.add(direction, 'year')
		case 'years':
			return date.add(direction * 12, 'year')
	}
}
