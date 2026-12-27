import { MAX_WIDGET_CSS_LENGTH } from '@/constants'
import { isSupportedWidgetCss } from '@/utils'

export function getScopedWidgetCss(css: string, scopeId: string) {
	if (
		!css.trim() ||
		css.length > MAX_WIDGET_CSS_LENGTH ||
		!isSupportedWidgetCss(css) ||
		typeof CSSStyleSheet === 'undefined' ||
		typeof CSSStyleSheet.prototype.replaceSync !== 'function'
	)
		return ''

	const sheet = new CSSStyleSheet()

	sheet.replaceSync(css)

	const rules = Array.from(sheet.cssRules)
		.filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule)
		.map(rule => `${rule.selectorText} { ${rule.style.cssText} }`)
		.join('\n')

	return rules && isSupportedWidgetCss(rules)
		? `@scope ([data-chat-widget="${scopeId}"]) {\n${rules}\n}`
		: ''
}
