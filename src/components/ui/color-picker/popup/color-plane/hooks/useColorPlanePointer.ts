import type { PointerEvent } from 'react'

import { clampColor } from '@/components/ui/color-picker/color-picker.utils'

import type { IColorPlaneProps } from '../color-plane.types'

export function useColorPlanePointer({ value, onChange }: IColorPlaneProps) {
	const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
		if (!event.currentTarget.hasPointerCapture(event.pointerId)) return

		const rect = event.currentTarget.getBoundingClientRect()

		if (!rect.width || !rect.height) return

		onChange({
			...value,
			s: clampColor((event.clientX - rect.left) / rect.width),
			v: 1 - clampColor((event.clientY - rect.top) / rect.height)
		})
	}

	const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0) return

		event.preventDefault()
		event.currentTarget.focus({ preventScroll: true })
		event.currentTarget.setPointerCapture(event.pointerId)
		onPointerMove(event)
	}

	const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
		if (event.currentTarget.hasPointerCapture(event.pointerId))
			event.currentTarget.releasePointerCapture(event.pointerId)
	}

	return { onPointerDown, onPointerMove, onPointerUp }
}
