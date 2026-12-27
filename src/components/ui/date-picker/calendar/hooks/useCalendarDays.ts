import type { Dayjs } from 'dayjs'
import { useEffect, useRef } from 'react'

import { useKeyboard } from '@/hooks'

import { getMonthDays, isDateDisabled } from '../../date-picker.util'
import type { ICalendarDaysProps } from '../calendar.types'

export function useCalendarDays({
	date,
	min,
	max,
	onNavigate
}: Pick<ICalendarDaysProps, 'date' | 'min' | 'max' | 'onNavigate'>) {
	const ref = useRef<HTMLTableElement>(null)
	const focusOnChange = useRef(true)
	const days = getMonthDays(date)
	const weeks = Array.from({ length: 6 }, (_, week) =>
		days.slice(week * 7, week * 7 + 7)
	)

	useEffect(() => {
		if (!focusOnChange.current) return

		ref.current
			?.querySelector<HTMLButtonElement>('button[tabindex="0"]')
			?.focus({ preventScroll: true })
		focusOnChange.current = false
	}, [date])

	const onMove = (next: Dayjs) => {
		if (isDateDisabled(next, min, max)) return

		focusOnChange.current = true
		onNavigate(next)
	}

	useKeyboard(
		{
			ArrowLeft: () => onMove(date.subtract(1, 'day')),
			ArrowRight: () => onMove(date.add(1, 'day')),
			ArrowUp: () => onMove(date.subtract(7, 'day')),
			ArrowDown: () => onMove(date.add(7, 'day')),
			Home: () => onMove(date.subtract((date.day() + 6) % 7, 'day')),
			End: () => onMove(date.add((7 - date.day()) % 7, 'day')),
			PageUp: event =>
				onMove(date.subtract(1, event.shiftKey ? 'year' : 'month')),
			PageDown: event => onMove(date.add(1, event.shiftKey ? 'year' : 'month'))
		},
		ref
	)

	return { ref, weeks }
}
