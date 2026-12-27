import { useId } from 'react'

import { hsvToHex } from '../../color-picker.utils'

import type { IColorPlaneProps } from './color-plane.types'
import { useColorPlaneKeyboard, useColorPlanePointer } from './hooks'

export function ColorPlane({ value, onChange }: IColorPlaneProps) {
	const id = useId()
	const ref = useColorPlaneKeyboard({ value, onChange })

	const { onPointerDown, onPointerMove, onPointerUp } = useColorPlanePointer({
		value,
		onChange
	})

	return (
		<>
			<div
				ref={ref}
				data-color-plane
				role='slider'
				tabIndex={0}
				aria-label='Color saturation and brightness'
				aria-describedby={`${id}-description`}
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={Math.round(value.s * 100)}
				aria-valuetext={`${Math.round(value.s * 100)}% saturation, ${Math.round(value.v * 100)}% brightness`}
				className='relative h-40 touch-none cursor-crosshair rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface'
				style={{
					background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${value.h} 100% 50%))`
				}}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
			>
				<span
					aria-hidden='true'
					className='pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.25)]'
					style={{
						left: `${value.s * 100}%`,
						top: `${(1 - value.v) * 100}%`,
						backgroundColor: hsvToHex(value)
					}}
				/>
			</div>
			<p id={`${id}-description`} className='sr-only'>
				Left/right: saturation. Up/down: brightness. Shift: larger steps.
			</p>
		</>
	)
}
