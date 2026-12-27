'use client'

import { useEffect, useRef } from 'react'

import { useKeyboard } from '@/hooks'

const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'

export function useModal(isOpen: boolean, onClose: () => void) {
	const modalRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!isOpen) return

		const overflow = document.body.style.overflow
		const activeElement = document.activeElement

		document.body.style.overflow = 'hidden'
		modalRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

		return () => {
			document.body.style.overflow = overflow

			if (activeElement instanceof HTMLElement) activeElement.focus()
		}
	}, [isOpen])

	useKeyboard(
		{
			Escape: onClose,
			Tab: event => {
				const elements = Array.from(
					modalRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
				)
				const index = elements.findIndex(
					element => element === document.activeElement
				)
				const nextIndex =
					(index + (event.shiftKey ? -1 : 1) + elements.length) %
					elements.length

				elements[nextIndex]?.focus()
			}
		},
		modalRef,
		isOpen
	)

	return { modalRef }
}
