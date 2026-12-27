import type { PropsWithChildren } from 'react'

import { Search, ThemeSwitch } from '@/components/elements'

import { Sidebar } from './sidebar'

export function MainLayout({ children }: PropsWithChildren) {
	return (
		<div className='page-container flex min-h-svh flex-1 items-start gap-10 py-4'>
			<a
				href='#account-content'
				className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-text-primary focus:px-4 focus:py-3 focus:text-text-inverse'
			>
				Skip to content
			</a>

			<Sidebar />

			<div className='min-w-0 flex-1 pb-4'>
				<header className='mb-6 flex items-center justify-between gap-4 sm:mb-8'>
					<Search />

					<ThemeSwitch />
				</header>

				<main id='account-content' tabIndex={-1}>
					{children}
				</main>
			</div>
		</div>
	)
}
