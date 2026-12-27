'use client'

import { useEffect, useRef, useState } from 'react'

export const useOutside = <T extends HTMLElement = HTMLElement>(
	initialIsVisible: boolean
) => {
	const [isShow, setIsShow] = useState(initialIsVisible)
	const ref = useRef<T>(null)

	useEffect(() => {
		const onClickOutside = (event: MouseEvent) => {
			if (ref.current && !event.composedPath().includes(ref.current)) {
				setIsShow(false)
			}
		}

		document.addEventListener('click', onClickOutside)

		return () => {
			document.removeEventListener('click', onClickOutside)
		}
	}, [])

	return { ref, isShow, setIsShow }
}
