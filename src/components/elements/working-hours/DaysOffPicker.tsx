import { useId } from 'react'

import { ErrorMessage, Field, Heading } from '@/components/ui'
import { WEEK_DAYS } from '@/constants'
import type { EWeekDay } from '@/types'

interface IDaysOffPickerProps {
	value: EWeekDay[]
	onChange: (value: EWeekDay[]) => void
	disabled?: boolean
	error?: string
	description: string
}

export function DaysOffPicker({
	value,
	onChange,
	disabled,
	error,
	description
}: IDaysOffPickerProps) {
	const id = useId()

	const onToggleDay = (day: EWeekDay) => {
		onChange(
			WEEK_DAYS.map(option => option.value).filter(option =>
				option === day ? !value.includes(option) : value.includes(option)
			)
		)
	}

	return (
		<fieldset
			disabled={disabled}
			aria-labelledby={id}
			aria-describedby={`${id}-hint`}
		>
			<Heading title='Days off' titleId={id} variant='caption' as='h3' />
			<p id={`${id}-hint`} className='mb-4 text-sm text-text-secondary'>
				{description}
			</p>
			<div className='grid grid-cols-4 gap-2 sm:grid-cols-7'>
				{WEEK_DAYS.map(day => (
					<Field
						key={day.value}
						type='checkbox'
						variant='card'
						label={day.shortLabel}
						name='daysOff'
						value={day.value}
						checked={value.includes(day.value)}
						onChange={() => onToggleDay(day.value)}
						aria-label={day.label}
					/>
				))}
			</div>
			<ErrorMessage message={error} className='mt-1.5' />
		</fieldset>
	)
}
