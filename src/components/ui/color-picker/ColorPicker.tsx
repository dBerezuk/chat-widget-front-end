'use client'

import { useId, useRef } from 'react'

import { useKeyboard, useOutside } from '@/hooks'
import { getValidHexColor } from '@/utils'

import { Button } from '../button'

import { ColorPickerPopup } from './popup'

interface IColorPickerProps {
	value: string
	onChange: (value: string) => void
	disabled?: boolean
	label?: string
}

export function ColorPicker({
	value,
	onChange,
	disabled = false,
	label = 'Choose a custom color'
}: IColorPickerProps) {
	const id = useId()
	const triggerRef = useRef<HTMLButtonElement>(null)

	const { ref, isShow, setIsShow } = useOutside<HTMLDivElement>(false)

	const color = getValidHexColor(value)

	const onClose = () => {
		setIsShow(false)
		triggerRef.current?.focus()
	}

	useKeyboard({ Escape: onClose }, ref, isShow)

	return (
		<div ref={ref} className='relative shrink-0'>
			<Button
				ref={triggerRef}
				variant='secondary'
				className='size-11 p-1.5'
				disabled={disabled}
				onClick={() => setIsShow(show => !show)}
				aria-label={label}
				aria-haspopup='dialog'
				aria-expanded={isShow && !disabled}
				aria-controls={`${id}-popup`}
			>
				<span
					className='size-7 rounded-md border border-black/5'
					style={{ backgroundColor: color }}
					aria-hidden='true'
				/>
			</Button>
			<ColorPickerPopup
				id={`${id}-popup`}
				isOpen={isShow && !disabled}
				value={value}
				onChange={onChange}
				onClose={onClose}
			/>
		</div>
	)
}
