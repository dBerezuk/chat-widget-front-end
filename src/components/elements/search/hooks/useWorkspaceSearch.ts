import { type FocusEvent, useId, useRef, useState } from 'react'

import { useOutside } from '@/hooks'

import { useSearchNavigation } from './useSearchNavigation'
import { useSearchQuery } from './useSearchQuery'

export function useWorkspaceSearch() {
	const id = useId()

	const inputRef = useRef<HTMLInputElement>(null)

	const { ref, isShow, setIsShow } = useOutside<HTMLDivElement>(false)
	const [search, setSearch] = useState('')

	const { workspaces, isOpen, isLoading, isError } = useSearchQuery(
		search,
		isShow
	)

	const onOpen = () => setIsShow(true)

	const onSearchChange = (value: string) => {
		setSearch(value)
		onOpen()
	}

	const onClose = () => {
		inputRef.current?.focus({ preventScroll: true })
		setIsShow(false)
	}

	const onSelect = () => {
		setSearch('')
		setIsShow(false)
	}

	const onFocusOut = (event: FocusEvent<HTMLDivElement>) => {
		if (
			event.relatedTarget &&
			!event.currentTarget.contains(event.relatedTarget)
		) {
			setIsShow(false)
		}
	}

	const { onMove } = useSearchNavigation({ ref, isOpen, onClose })

	const onSubmit = () => {
		onOpen()

		if (isOpen && !isLoading && !isError && workspaces.length) {
			onMove(1)
		} else {
			inputRef.current?.focus()
		}
	}

	return {
		id,
		ref,
		inputRef,
		search,
		workspaces,
		isOpen,
		isLoading,
		isError,
		onOpen,
		onSearchChange,
		onSelect,
		onFocusOut,
		onSubmit
	}
}
