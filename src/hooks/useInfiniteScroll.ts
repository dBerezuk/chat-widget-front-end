import { type RefObject, useEffect, useRef } from 'react'

interface IInfiniteScrollOptions {
	rootRef?: RefObject<HTMLElement | null>
	isEnabled: boolean
	onLoadMore: () => void
}

export function useInfiniteScroll({
	rootRef,
	isEnabled,
	onLoadMore
}: IInfiniteScrollOptions) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const target = ref.current
		const root = rootRef?.current ?? null

		if (!isEnabled || !target || (rootRef && !root)) return

		let isRequested = false
		const observer = new IntersectionObserver(
			entries => {
				if (isRequested || !entries.some(entry => entry.isIntersecting)) return

				isRequested = true
				observer.disconnect()
				onLoadMore()
			},
			{ root, rootMargin: '64px 0px' }
		)

		observer.observe(target)

		return () => {
			isRequested = true
			observer.disconnect()
		}
	}, [rootRef, isEnabled, onLoadMore])

	return ref
}
