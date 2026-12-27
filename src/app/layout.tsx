import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'

import { COOKIE_KEYS } from '@/config/cookies.config'
import { MainProvider } from '@/providers'

import './globals.css'

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	display: 'swap'
})

export const metadata: Metadata = {
	title: 'Chat Widget',
	description:
		'Manage support conversations, widgets, and your team in one place.'
}

export const viewport: Viewport = {
	width: 1440,
	initialScale: undefined
}

export const instant = false

export default async function RootLayout({ children }: LayoutProps<'/'>) {
	const cookieStore = await cookies()
	const isDark = cookieStore.get(COOKIE_KEYS.theme)?.value === 'dark'
	const accentColor = cookieStore.get(COOKIE_KEYS.accentColor)?.value ?? 'blue'

	return (
		<html
			lang='en'
			className={`${inter.variable} h-full antialiased${isDark ? ' dark' : ''}`}
			data-accent={accentColor}
		>
			<body className='min-h-full flex flex-col'>
				<MainProvider>{children}</MainProvider>
			</body>
		</html>
	)
}
