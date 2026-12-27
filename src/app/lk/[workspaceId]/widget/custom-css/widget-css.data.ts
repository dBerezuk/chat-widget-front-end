import { WIDGET_CSS_CLASSES } from '@/components/elements/chat-widget'

export const WIDGET_CSS_SELECTORS = Object.values(WIDGET_CSS_CLASSES).map(
	className => `.${className}`
)
