import { use, useSyncExternalStore } from 'react'
import { browser } from 'react-dom'

function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange)

	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['class', 'data-accent']
	})

	return () => observer.disconnect()
}

function getSnapshot() {
	const root = document.documentElement

	return `${root.classList.contains('dark') ? 'dark' : 'light'}:${root.dataset.accent ?? ''}`
}

export function useChartTheme() {
	use(browser())

	const snapshot = useSyncExternalStore(subscribe, getSnapshot)
	const mode = snapshot.startsWith('dark:') ? 'dark' : 'light'
	const styles = getComputedStyle(document.documentElement)

	const color = (name: string) => {
		const value = styles.getPropertyValue(`--color-${name}`).trim()

		return value.startsWith('light-dark(')
			? value.slice(11, -1).split(',')[mode === 'dark' ? 1 : 0].trim()
			: value
	}

	return {
		mode,
		primary: color('primary'),
		success: color('success'),
		warning: color('warning'),
		info: color('info'),
		danger: color('danger'),
		border: color('border'),
		text: color('text-secondary'),
		muted: color('text-muted')
	} as const
}
