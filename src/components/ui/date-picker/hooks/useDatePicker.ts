import { type FocusEvent, useId, useImperativeHandle, useRef } from 'react'

import { useKeyboard, useOutside, usePopupPosition } from '@/hooks'

import type { IDatePickerProps } from '../date-picker.types'

export function useDatePicker({
	disabled = false,
	ref: fieldRef,
	onBlur,
	onChange
}: Pick<IDatePickerProps, 'disabled' | 'ref' | 'onBlur' | 'onChange'>) {
	const id = useId()
	const triggerRef = useRef<HTMLButtonElement>(null)
	const popupRef = useRef<HTMLDivElement>(null)
	const { ref, isShow, setIsShow } = useOutside<HTMLDivElement>(false)
	const isOpen = isShow && !disabled

	const onClose = () => {
		setIsShow(false)
		triggerRef.current?.focus({ preventScroll: true })
	}

	const onToggle = () => setIsShow(show => !show)

	const onSelect = (date: string) => {
		onChange(date)
		onBlur?.()
		onClose()
	}

	const onFocusOut = (event: FocusEvent<HTMLDivElement>) => {
		if (
			!event.relatedTarget ||
			event.currentTarget.contains(event.relatedTarget)
		)
			return

		setIsShow(false)
		onBlur?.()
	}

	useImperativeHandle(fieldRef, () => triggerRef.current!, [])

	useKeyboard({ Escape: onClose }, ref, isOpen)
	usePopupPosition(triggerRef, popupRef, isOpen, setIsShow)

	return {
		id,
		ref,
		popupRef,
		isOpen,
		onSelect,
		onToggle,
		onFocusOut,
		triggerRef
	}
}
