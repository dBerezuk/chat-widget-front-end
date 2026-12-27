'use client'

import { ChevronDown, Clock3 } from 'lucide-react'
import { useId, useRef } from 'react'

import { useKeyboard, useOutside } from '@/hooks'
import { cn } from '@/utils'

import { Button } from '../button'
import { ErrorMessage } from '../error-message'
import { Heading } from '../heading'

import { TimePickerPopup } from './popup'

interface ITimePickerProps {
	label: string
	value: string
	onChange: (value: string) => void
	disabled?: boolean
	error?: string
}

export function TimePicker({
	label,
	value,
	onChange,
	disabled = false,
	error
}: ITimePickerProps) {
	const id = useId()
	const triggerRef = useRef<HTMLButtonElement>(null)
	const { ref, isShow, setIsShow } = useOutside<HTMLDivElement>(false)
	const onClose = () => {
		setIsShow(false)
		triggerRef.current?.focus()
	}
	useKeyboard({ Escape: onClose, Enter: onClose }, ref, isShow)

	return (
		<div ref={ref} className='relative min-w-0'>
			<Heading
				title={label}
				titleId={`${id}-label`}
				variant='caption'
				as='h3'
			/>
			<Button
				ref={triggerRef}
				variant='secondary'
				disabled={disabled}
				onClick={() => setIsShow(show => !show)}
				aria-labelledby={`${id}-label ${id}-value`}
				aria-haspopup='dialog'
				aria-expanded={isShow && !disabled}
				aria-controls={isShow && !disabled ? `${id}-popup` : undefined}
				aria-invalid={!!error}
				aria-describedby={error ? `${id}-error` : undefined}
				className='w-full justify-between'
			>
				<span className='flex items-center gap-2.5'>
					<Clock3
						aria-hidden='true'
						className='size-4 shrink-0 text-text-muted'
						strokeWidth={1.7}
					/>
					<span id={`${id}-value`} className='tabular-nums'>
						{value}
					</span>
				</span>
				<ChevronDown
					aria-hidden='true'
					className={cn(
						'size-4 shrink-0 text-text-muted transition-transform duration-150 motion-reduce:transition-none',
						isShow && !disabled && 'rotate-180'
					)}
				/>
			</Button>
			<TimePickerPopup
				id={`${id}-popup`}
				isOpen={isShow && !disabled}
				labelledBy={`${id}-label`}
				value={value}
				onChange={onChange}
				onClose={onClose}
			/>
			<ErrorMessage id={`${id}-error`} message={error} className='mt-1.5' />
		</div>
	)
}
