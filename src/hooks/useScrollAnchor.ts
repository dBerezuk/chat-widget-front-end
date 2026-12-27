import { useLayoutEffect, useRef } from 'react'

interface IScrollAnchorOptions {
	firstItemId?: string | number
	lastItemId?: string | number
	bottomThreshold?: number
	scrollToBottomOnMount?: boolean
}

interface IScrollSnapshot extends Pick<
	IScrollAnchorOptions,
	'firstItemId' | 'lastItemId'
> {
	height: number
}

export function useScrollAnchor<T extends HTMLElement = HTMLDivElement>({
	firstItemId,
	lastItemId,
	bottomThreshold = 48,
	scrollToBottomOnMount = true
}: IScrollAnchorOptions) {
	const ref = useRef<T>(null)
	const isAtBottom = useRef(true)
	const previous = useRef<IScrollSnapshot>({ height: 0 })

	const onScroll = () => {
		const element = ref.current

		if (!element) return

		isAtBottom.current =
			element.scrollHeight - element.scrollTop - element.clientHeight <=
			bottomThreshold
	}

	useLayoutEffect(() => {
		const element = ref.current

		if (!element || lastItemId === undefined) {
			isAtBottom.current = true
			previous.current = { height: 0 }

			return
		}

		const last = previous.current

		if (last.lastItemId === undefined) {
			if (scrollToBottomOnMount) element.scrollTop = element.scrollHeight
		} else if (lastItemId !== last.lastItemId && isAtBottom.current) {
			element.scrollTop = element.scrollHeight
		} else if (
			lastItemId === last.lastItemId &&
			firstItemId !== last.firstItemId
		) {
			element.scrollTop += element.scrollHeight - last.height
		}

		isAtBottom.current =
			element.scrollHeight - element.scrollTop - element.clientHeight <=
			bottomThreshold

		previous.current = {
			firstItemId,
			lastItemId,
			height: element.scrollHeight
		}
	}, [firstItemId, lastItemId, bottomThreshold, scrollToBottomOnMount])

	return { ref, onScroll }
}
