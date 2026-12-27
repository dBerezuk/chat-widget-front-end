import { useEffect, useRef } from 'react'

export function useCalendarOptionsFocus() {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const active = ref.current?.querySelector<HTMLButtonElement>(
			'[aria-pressed="true"]:not(:disabled)'
		)
		const first = ref.current?.querySelector<HTMLButtonElement>(
			'button:not(:disabled)'
		)
		const target = active ?? first

		target?.focus({ preventScroll: true })
	}, [])

	return ref
}
