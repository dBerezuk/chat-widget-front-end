import type { PropsWithChildren } from 'react'

import { cn } from '@/utils'

export function AuthLayout({ children }: PropsWithChildren) {
	return (
		<main className='relative isolate flex min-h-svh flex-1 items-center justify-center overflow-hidden bg-surface px-4 py-4 sm:px-8'>
			<div
				aria-hidden='true'
				className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
			>
				<div
					className={cn(
						'motion-safe:animate-glow motion-safe:will-change-transform',
						'absolute top-1/2 left-1/2 -mt-4 -ml-72 h-80 w-96 rounded-full bg-primary/40 blur-[50px] sm:h-96 sm:w-[28rem]'
					)}
				/>
				<div
					className={cn(
						'motion-safe:animate-glow-reverse motion-safe:will-change-transform',
						'absolute top-1/2 left-1/2 -mt-80 ml-8 h-[26rem] w-72 rounded-full bg-primary/50 blur-[55px] sm:w-96'
					)}
				/>
				<div
					className={cn(
						'motion-safe:animate-glow-slow motion-safe:will-change-transform',
						'absolute top-1/2 left-1/2 -mt-60 -ml-44 h-72 w-96 rounded-full bg-info/25 blur-[50px]'
					)}
				/>
			</div>
			<div className='w-full max-w-[420px] motion-safe:animate-slide-up'>
				{children}
			</div>
		</main>
	)
}
