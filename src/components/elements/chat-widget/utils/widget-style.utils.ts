import type { CSSProperties } from 'react'

import type { TWidgetSettings } from '@/schemas'
import { getValidHexColor } from '@/utils'

export function getWidgetTextColor(color: string) {
	const channels = [1, 3, 5].map(
		index => parseInt(color.slice(index, index + 2), 16) / 255
	)

	const [red, green, blue] = channels.map(channel =>
		channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
	)

	return red * 0.2126 + green * 0.7152 + blue * 0.0722 > 0.179
		? '#111827'
		: '#ffffff'
}

export function getWidgetStyles(settings: TWidgetSettings): CSSProperties {
	const accent = getValidHexColor(settings.primaryColor)
	const isDark = settings.theme === 'dark'
	const background = isDark ? '#171c27' : '#ffffff'

	return {
		'--widget-accent': accent,
		'--widget-on-accent': getWidgetTextColor(accent),
		'--widget-bg': background,
		'--widget-text': isDark ? '#f1f5f9' : '#172033',
		'--widget-muted': isDark ? '#a6b0c2' : '#687385',
		'--widget-border': isDark ? '#2d3545' : '#e8ecf2',
		'--widget-soft': `color-mix(in srgb, ${accent} 10%, ${background})`,
		'--widget-radius': settings.cornerStyle === 'rounded' ? '24px' : '14px'
	} as CSSProperties
}
