import { type RefObject, useLayoutEffect } from 'react'

import { WIDGET_CSS_CLASSES } from '@/components/elements/chat-widget'
import type { TWidgetSettings } from '@/schemas'

export function useEmbedSize(
	ref: RefObject<HTMLDivElement | null>,
	position: TWidgetSettings['position'],
	isOpen: boolean
) {
	useLayoutEffect(() => {
		if (window.parent === window || !document.referrer) return

		const parentOrigin = new URL(document.referrer).origin

		const launcher = ref.current?.querySelector<HTMLButtonElement>(
			`.${WIDGET_CSS_CLASSES.launcher}`
		)

		if (!launcher) return

		const onResize = () => {
			window.parent.postMessage(
				{
					type: 'chat-widget:resize',
					position,
					isOpen,
					width: launcher.offsetWidth + 40,
					height: launcher.offsetHeight + 40
				},
				parentOrigin
			)
		}

		onResize()

		const observer = new ResizeObserver(onResize)

		observer.observe(launcher)

		return () => observer.disconnect()
	}, [ref, position, isOpen])
}
