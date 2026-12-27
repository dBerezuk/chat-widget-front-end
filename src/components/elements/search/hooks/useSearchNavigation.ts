import type { RefObject } from 'react'

import { useKeyboard } from '@/hooks'

interface ISearchNavigationProps {
	ref: RefObject<HTMLDivElement | null>
	isOpen: boolean
	onClose: () => void
}

export function useSearchNavigation({
	ref,
	isOpen,
	onClose
}: ISearchNavigationProps) {
	const onMove = (direction: number) => {
		const results = Array.from(
			ref.current?.querySelectorAll<HTMLAnchorElement>(
				'[data-search-result]'
			) ?? []
		)
		if (!results.length) return false

		const current = results.findIndex(item => item === document.activeElement)
		const index =
			current === -1
				? direction > 0
					? 0
					: results.length - 1
				: (current + direction + results.length) % results.length

		results[index]?.focus()
	}

	useKeyboard(
		{
			Escape: onClose,
			ArrowDown: () => onMove(1),
			ArrowUp: () => onMove(-1)
		},
		ref,
		isOpen
	)

	return { onMove }
}
