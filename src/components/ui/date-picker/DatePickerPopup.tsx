import type { RefObject } from 'react'

import { DatePickerCalendar } from './calendar'
import type { IDatePickerProps } from './date-picker.types'

interface IDatePickerPopupProps extends Pick<
	IDatePickerProps,
	'value' | 'min' | 'max'
> {
	id: string
	ref: RefObject<HTMLDivElement | null>
	onSelect: (date: string) => void
}

export function DatePickerPopup({
	id,
	ref,
	value,
	min,
	max,
	onSelect
}: IDatePickerPopupProps) {
	return (
		<div
			ref={ref}
			id={`${id}-popup`}
			role='dialog'
			aria-labelledby={`${id}-label`}
			data-open='true'
			className='dropdown-transition fixed z-40 w-[300px] max-w-[calc(100vw-16px)] max-h-[calc(100dvh-16px)] overflow-y-auto rounded-xl border border-border bg-surface p-3 shadow-xl'
		>
			<DatePickerCalendar
				value={value}
				min={min}
				max={max}
				onSelect={onSelect}
			/>
		</div>
	)
}
