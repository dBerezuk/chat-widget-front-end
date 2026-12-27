import {
	DOMAIN_SEPARATOR_REGEX,
	WIDGET_CSS_UNSUPPORTED_REGEX
} from '@/constants'

export function parseWidgetDomains(value: string) {
	return [
		...new Set(
			value
				.split(DOMAIN_SEPARATOR_REGEX)
				.map(domain => domain.trim().toLowerCase())
				.filter(Boolean)
		)
	]
}

export const isSupportedWidgetCss = (css: string) =>
	!WIDGET_CSS_UNSUPPORTED_REGEX.test(css)
