'use client'

import { useState } from 'react'

import { COOKIE_KEYS } from '@/config/cookies.config'
import { cookieService } from '@/services'

export function useTheme() {
	const [isDark, setIsDark] = useState(() =>
		document.documentElement.classList.contains('dark')
	)

	const onChangeTheme = () => {
		const nextIsDark = !isDark

		setIsDark(nextIsDark)
		document.documentElement.classList.toggle('dark', nextIsDark)

		cookieService.set(COOKIE_KEYS.theme, nextIsDark ? 'dark' : 'light', {
			expires: 365
		})
	}

	return { isDark, onChangeTheme }
}
