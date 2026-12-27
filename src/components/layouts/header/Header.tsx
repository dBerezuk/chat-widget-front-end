import { Suspense } from 'react'

import { Logo } from '@/components/elements'
import { ButtonSkeleton } from '@/components/ui'

import { HeaderAccount } from './HeaderAccount'

export function Header() {
	return (
		<header className='flex items-center justify-between gap-4 py-3'>
			<Logo />
			<Suspense
				fallback={
					<ButtonSkeleton className='min-w-28 shrink-0 whitespace-nowrap'>
						My account
					</ButtonSkeleton>
				}
			>
				<HeaderAccount />
			</Suspense>
		</header>
	)
}
