import { useDeferredValue, useId, useLayoutEffect, useRef } from 'react'

import { getScopedWidgetCss } from './utils/widget-css.utils'

export function useWidgetCustomCss(value: string) {
	const scopeId = useId()
	const styleRef = useRef<HTMLStyleElement>(null)
	const css = useDeferredValue(value)

	useLayoutEffect(() => {
		if (styleRef.current)
			styleRef.current.textContent = getScopedWidgetCss(css, scopeId)
	}, [css, scopeId])

	return { scopeId, styleRef }
}
