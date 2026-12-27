'use client'

import { CalendarDays } from 'lucide-react'

import { cn } from '@/utils'

import { Button } from '../button'
import { ErrorMessage } from '../error-message'
import { Heading } from '../heading'

import type { IDatePickerProps } from './date-picker.types'
import { parseDate } from './date-picker.util'
import { DatePickerPopup } from './DatePickerPopup'
import { useDatePicker } from './hooks'

export function DatePicker({
	label,
	value,
	onChange,
	onBlur,
	ref: fieldRef,
	disabled = false,
	error,
	className,
	min,
	max
}: IDatePickerProps) {
	const {
		id,
		ref,
		popupRef,
		isOpen,
		onSelect,
		onToggle,
		onFocusOut,
		triggerRef
	} = useDatePicker({ disabled, ref: fieldRef, onBlur, onChange })

	return (
		<div
			ref={ref}
			className={cn('relative min-w-0', className)}
			onBlur={onFocusOut}
		>
			<Heading
				title={label}
				titleId={`${id}-label`}
				variant='caption'
				as='label'
				htmlFor={id}
			/>
			<Button
				ref={triggerRef}
				id={id}
				variant='secondary'
				disabled={disabled}
				onClick={onToggle}
				aria-labelledby={`${id}-label ${id}-value`}
				aria-haspopup='dialog'
				aria-expanded={isOpen}
				aria-controls={isOpen ? `${id}-popup` : undefined}
				aria-invalid={!!error}
				aria-describedby={error ? `${id}-error` : undefined}
				className={cn(
					'w-full justify-between px-3 font-normal',
					error && 'border-danger'
				)}
			>
				<span id={`${id}-value`} className='tabular-nums'>
					{parseDate(value)?.format('DD.MM.YYYY') ?? 'Select date'}
				</span>
				<CalendarDays
					className='size-4 shrink-0 text-text-muted'
					strokeWidth={1.7}
					aria-hidden='true'
				/>
			</Button>
			{isOpen && (
				<DatePickerPopup
					ref={popupRef}
					id={id}
					value={value}
					min={min}
					max={max}
					onSelect={onSelect}
				/>
			)}
			<ErrorMessage id={`${id}-error`} message={error} className='mt-1.5' />
		</div>
	)
}
