import { useEffect, useRef } from 'react'

import { useKeyboard } from '@/hooks'

import { Button } from '../../button'
import { Heading } from '../../heading'
import { hexToHsv } from '../color-picker.utils'
import { useColorPicker } from '../useColorPicker'

import { ColorPlane } from './color-plane'
import { ColorHexField } from './ColorHexField'
import { ColorHueSlider } from './ColorHueSlider'
import { ColorRgbFields } from './ColorRgbFields'

interface IColorPickerPopupProps {
	id: string
	isOpen: boolean
	value: string
	onChange: (value: string) => void
	onClose: () => void
}

export function ColorPickerPopup({
	id,
	isOpen,
	value,
	onChange,
	onClose
}: IColorPickerPopupProps) {
	const ref = useRef<HTMLDivElement>(null)

	const { color, hsv, rgb, onChangeHsv, onChangeRgb } = useColorPicker(
		value,
		onChange
	)

	useKeyboard(
		{ Enter: event => event.target instanceof HTMLInputElement },
		ref,
		isOpen
	)

	useEffect(() => {
		if (isOpen)
			ref.current
				?.querySelector<HTMLElement>('[data-color-plane]')
				?.focus({ preventScroll: true })
	}, [isOpen])

	return (
		<div
			ref={ref}
			id={id}
			role='dialog'
			aria-labelledby={`${id}-title`}
			data-open={isOpen}
			aria-hidden={!isOpen}
			inert={!isOpen}
			className='dropdown-transition absolute top-full left-0 z-50 mt-2 w-72 max-w-[calc(100vw_-_6rem)] rounded-2xl border border-border bg-surface p-3.5 shadow-xl shadow-text-primary/15'
		>
			<div className='mb-3 flex items-center justify-between gap-3'>
				<Heading
					title='Custom color'
					titleId={`${id}-title`}
					variant='caption'
					as='h3'
					className='mb-0'
				/>
				<span
					aria-hidden='true'
					className='size-4 rounded-full border border-border'
					style={{ backgroundColor: color }}
				/>
			</div>
			<ColorPlane value={hsv} onChange={onChangeHsv} />
			<ColorHueSlider
				value={hsv.h}
				onChange={h => onChangeHsv({ ...hsv, h })}
			/>
			<ColorRgbFields value={rgb} onChange={onChangeRgb} />
			<div className='mt-3'>
				<ColorHexField
					value={color}
					onChange={hex => {
						const next = hexToHsv(hex)
						onChangeHsv({ ...next, h: next.s === 0 ? hsv.h : next.h })
					}}
				/>
			</div>
			<Button variant='secondary' onClick={onClose} className='mt-3 w-full'>
				Done
			</Button>
		</div>
	)
}
