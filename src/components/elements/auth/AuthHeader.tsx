import { MessagesSquare } from 'lucide-react'

import { cn } from '@/utils'

import type { TAuthHeaderProps } from './auth.types'

export function AuthHeader({ title, description }: TAuthHeaderProps) {
	return (
		<header
			className={cn(
				'mb-5 text-center',
				"after:mt-5 after:block after:h-[0.5px] after:bg-linear-to-r after:from-transparent after:via-border-strong/50 after:to-transparent after:content-['']"
			)}
		>
			<div
				className='mx-auto mb-3 flex size-10 items-center justify-center rounded-xl bg-text-primary text-text-inverse'
				aria-hidden='true'
			>
				<MessagesSquare className='size-5' />
			</div>
			<h1 id='auth-title' className='text-2xl font-semibold tracking-tight'>
				{title}
			</h1>
			<p className='mt-2 text-sm leading-5 text-text-secondary'>
				{description}
			</p>
		</header>
	)
}
