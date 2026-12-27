import { useEffect, useRef } from 'react'

import { useKeyboard, useOutside, usePopupPosition } from '@/hooks'

export function useDropdown<T extends string>(
	onChange: (value: T) => void,
	isMini = false
) {
	const { ref, isShow, setIsShow } = useOutside<HTMLDivElement>(false)

	const triggerRef = useRef<HTMLButtonElement>(null)
	const menuRef = useRef<HTMLUListElement>(null)

	usePopupPosition(triggerRef, menuRef, isMini && isShow, setIsShow)

	useEffect(() => {
		if (isShow) {
			ref.current
				?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
				?.focus({ preventScroll: true })
		}
	}, [isShow, ref])

	const onClose = () => {
		setIsShow(false)
		triggerRef.current?.focus({ preventScroll: true })
	}

	const onSelect = (value: T) => {
		onChange(value)
		onClose()
	}

	const onMoveFocus = (event: KeyboardEvent) => {
		if (!isShow) {
			setIsShow(true)

			return
		}

		const items = Array.from(
			ref.current?.querySelectorAll<HTMLButtonElement>(
				'[role="menuitemradio"]'
			) ?? []
		)

		if (!items.length) return

		const current = items.findIndex(item => item === document.activeElement)
		let index: number

		switch (event.key) {
			case 'Home':
				index = 0
				break
			case 'End':
				index = items.length - 1
				break
			case 'ArrowDown':
				index = (current + 1 + items.length) % items.length
				break
			default:
				index = (current - 1 + items.length) % items.length
		}

		items[index]?.focus()
	}

	const onToggle = () => setIsShow(value => !value)

	useKeyboard(
		{
			Escape: isShow ? onClose : undefined,
			ArrowDown: onMoveFocus,
			ArrowUp: onMoveFocus,
			Home: onMoveFocus,
			End: onMoveFocus
		},
		ref
	)

	return { ref, triggerRef, menuRef, isShow, onToggle, onSelect }
}
