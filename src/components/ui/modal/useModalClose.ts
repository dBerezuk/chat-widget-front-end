'use client'

import { useAtom } from 'jotai'

import { activeModalIdAtom } from './modal.jotai'

export function useModalClose() {
	const [modalId, setActiveModalId] = useAtom(activeModalIdAtom)

	return () =>
		setActiveModalId(current => (current === modalId ? null : current))
}
