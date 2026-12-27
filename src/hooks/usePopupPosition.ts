'use client'

import { type RefObject, useLayoutEffect } from 'react'

export function usePopupPosition(
	triggerRef: RefObject<HTMLButtonElement | null>,
	popupRef: RefObject<HTMLElement | null>,
	isOpen: boolean,
	setIsShow: (value: boolean) => void
) {
	useLayoutEffect(() => {
		const trigger = triggerRef.current
		const popup = popupRef.current
		if (!isOpen || !trigger || !popup) return

		const { left, top, bottom } = trigger.getBoundingClientRect()
		const x = Math.max(
			8,
			Math.min(left, window.innerWidth - popup.offsetWidth - 8)
		)
		const opensUp = bottom + 6 + popup.offsetHeight > window.innerHeight - 8
		const y = opensUp ? Math.max(8, top - popup.offsetHeight - 6) : bottom + 6
		popup.style.left = `${x}px`
		popup.style.top = `${y}px`
		popup.style.transformOrigin = opensUp ? 'bottom' : 'top'

		const onScroll = (event: Event) => {
			if (event.target instanceof Node && popup.contains(event.target)) return
			setIsShow(false)
		}
		const onResize = () => setIsShow(false)
		window.addEventListener('scroll', onScroll, true)
		window.addEventListener('resize', onResize)

		return () => {
			window.removeEventListener('scroll', onScroll, true)
			window.removeEventListener('resize', onResize)
		}
	}, [isOpen, popupRef, setIsShow, triggerRef])
}
