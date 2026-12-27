import dayjs, { type Dayjs } from 'dayjs'
import { useState } from 'react'

import type { TCalendarView } from '../../date-picker.types'
import { clampDate, isDateDisabled, parseDate } from '../../date-picker.util'
import type { IDatePickerCalendarProps } from '../calendar.types'
import { getAdjacentPeriod, getCalendarOptions } from '../calendar.util'

export function useDatePickerCalendar({
	value,
	min,
	max,
	onSelect
}: IDatePickerCalendarProps) {
	const today = dayjs.utc().startOf('day')
	const selected = parseDate(value)
	const minDate = parseDate(min)
	const maxDate = parseDate(max)
	const [date, setDate] = useState(() =>
		clampDate(selected ?? today, minDate, maxDate)
	)
	const [view, setView] = useState<TCalendarView>('days')

	const yearStart = Math.floor(date.year() / 12) * 12
	const options = getCalendarOptions(date, view, yearStart, minDate, maxDate)
	const optionValue = view === 'months' ? date.month() : date.year()
	const isTodayDisabled = isDateDisabled(today, minDate, maxDate)

	const onNavigatePeriod = (direction: number) =>
		setDate(getAdjacentPeriod(date, view, direction))

	const onSelectDay = (day: Dayjs) => onSelect(day.format('YYYY-MM-DD'))

	const onSelectOption = (option: number) => {
		const day = view === 'months' ? date.month(option) : date.year(option)

		setDate(clampDate(day, minDate, maxDate))
		setView('days')
	}

	const onSelectToday = () => onSelectDay(today)

	return {
		date,
		today,
		selected,
		minDate,
		maxDate,
		view,
		yearStart,
		options,
		optionValue,
		isTodayDisabled,
		setView,
		onNavigateDay: setDate,
		onNavigatePeriod,
		onSelectDay,
		onSelectOption,
		onSelectToday
	}
}
