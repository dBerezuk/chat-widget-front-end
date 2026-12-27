import type { Ref } from 'react'

export interface IDatePickerProps {
	label: string
	value: string
	onChange: (value: string) => void
	onBlur?: () => void
	ref?: Ref<HTMLButtonElement>
	disabled?: boolean
	error?: string
	className?: string
	min?: string
	max?: string
}

export type TCalendarView = 'days' | 'months' | 'years'
