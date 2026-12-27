'use client'

import { type RefObject, useEffect } from 'react'

type TKeyHandlers = Partial<
	Record<string, (event: KeyboardEvent) => boolean | void>
>

export function useKeyboard(
	handlers: TKeyHandlers,
	ref?: RefObject<HTMLElement | null>,
	isEnabled = true,
	shouldHandle?: (event: KeyboardEvent) => boolean
) {
	useEffect(() => {
		if (!isEnabled) return

		const target: EventTarget | null = ref ? ref.current : document
		if (!target) return

		const onKeyDown = (event: Event) => {
			if (
				!(event instanceof KeyboardEvent) ||
				event.defaultPrevented ||
				event.isComposing ||
				event.ctrlKey ||
				event.metaKey ||
				event.altKey ||
				(shouldHandle && !shouldHandle(event))
			) {
				return
			}

			const handler = handlers[event.key]

			if (!handler) return

			if (handler(event) !== false) event.preventDefault()
		}

		target.addEventListener('keydown', onKeyDown)

		return () => {
			target.removeEventListener('keydown', onKeyDown)
		}
	}, [handlers, ref, isEnabled, shouldHandle])
}
