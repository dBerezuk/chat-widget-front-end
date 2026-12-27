'use client'

import { type PrimitiveAtom, useAtom } from 'jotai'
import { useCallback, useEffect, useId, useRef } from 'react'

export function useOutsideJotai<T extends HTMLElement = HTMLElement>(
	stateAtom: PrimitiveAtom<string | null>
) {
	const id = useId()
	const ref = useRef<T>(null)
	const [activeId, setActiveId] = useAtom(stateAtom)

	const isOpen = activeId === id
	const onOpen = () => setActiveId(id)
	const onClose = useCallback(() => setActiveId(null), [setActiveId])

	useEffect(() => {
		if (!isOpen) return

		const onClickOutside = (event: MouseEvent) => {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				onClose()
			}
		}

		document.addEventListener('click', onClickOutside)

		return () => {
			document.removeEventListener('click', onClickOutside)
		}
	}, [isOpen, onClose])

	return { ref, isOpen, onOpen, onClose }
}
