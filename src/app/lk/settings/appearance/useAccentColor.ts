import { useState } from 'react'

import { COOKIE_KEYS } from '@/config/cookies.config'
import { cookieService } from '@/services'

import { ACCENT_COLORS, type TAccentColor } from './appearance.data'

export function useAccentColor() {
	const [accentColor, setAccentColor] = useState(() => {
		const savedColor = document.documentElement.dataset.accent

		return (
			ACCENT_COLORS.find(color => color.value === savedColor)?.value ?? 'blue'
		)
	})

	const onChangeAccentColor = (color: TAccentColor['value']) => {
		setAccentColor(color)

		document.documentElement.dataset.accent = color

		cookieService.set(COOKIE_KEYS.accentColor, color, { expires: 365 })
	}

	return { accentColor, onChangeAccentColor }
}
