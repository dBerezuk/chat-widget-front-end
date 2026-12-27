import Cookies from 'js-cookie'

import { COOKIE_OPTIONS } from '@/config/cookies.config'

class CookieService {
	get(name: string) {
		return Cookies.get(name)
	}

	set(name: string, value: string, options?: Cookies.CookieAttributes) {
		return Cookies.set(name, value, { ...COOKIE_OPTIONS, ...options })
	}

	remove(name: string) {
		Cookies.remove(name, COOKIE_OPTIONS)
	}
}

export const cookieService = new CookieService()
