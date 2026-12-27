import type { Dayjs } from 'dayjs'

import type { IDatePickerProps } from '../date-picker.types'

export interface IDatePickerCalendarProps extends Pick<
	IDatePickerProps,
	'value' | 'min' | 'max'
> {
	onSelect: (value: string) => void
}

export interface ICalendarDaysProps {
	date: Dayjs
	today: Dayjs
	selected?: Dayjs
	min?: Dayjs
	max?: Dayjs
	onNavigate: (date: Dayjs) => void
	onSelect: (date: Dayjs) => void
}
