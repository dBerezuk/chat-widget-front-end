export const COOKIE_KEYS = {
	theme: 'theme',
	accentColor: 'accentColor'
} as const

export const COOKIE_OPTIONS = {
	path: '/',
	sameSite: 'lax',
	secure: process.env.NODE_ENV === 'production'
} as const
