import { useRef } from 'react'

import { clampColor } from '@/components/ui/color-picker/color-picker.utils'
import { useKeyboard } from '@/hooks'

import type { IColorPlaneProps } from '../color-plane.types'

export function useColorPlaneKeyboard({ value, onChange }: IColorPlaneProps) {
	const ref = useRef<HTMLDivElement>(null)

	const onMoveKeyboard = (axis: 's' | 'v', step: number) => {
		onChange({
			...value,
			[axis]: clampColor(value[axis] + step)
		})
	}

	const getKeyboardStep = (event: KeyboardEvent) =>
		event.shiftKey ? 0.1 : 0.01

	useKeyboard(
		{
			ArrowLeft: event => onMoveKeyboard('s', -getKeyboardStep(event)),
			ArrowRight: event => onMoveKeyboard('s', getKeyboardStep(event)),
			ArrowUp: event => onMoveKeyboard('v', getKeyboardStep(event)),
			ArrowDown: event => onMoveKeyboard('v', -getKeyboardStep(event))
		},
		ref
	)

	return ref
}
