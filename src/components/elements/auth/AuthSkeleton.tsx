import { ButtonSkeleton, Skeleton } from '@/components/ui'
import { AUTH_CONFIG, AUTH_FIELDS } from '@/config/auth.config'
import { cn } from '@/utils'

import type { IAuthProps } from './auth.types'
import { AuthHeader } from './AuthHeader'

export function AuthSkeleton({ mode }: Pick<IAuthProps, 'mode'>) {
	const content = AUTH_CONFIG[mode]

	return (
		<section
			aria-busy='true'
			aria-label='Loading account form'
			className='w-full max-w-[420px] rounded-2xl border border-border/80 bg-surface p-5 shadow-xl shadow-text-primary/5 sm:p-6'
		>
			<AuthHeader title={content.title} description={content.description} />
			<div className='space-y-4'>
				<div className='grid grid-cols-2 gap-3'>
					{content.fields.map(name => (
						<div
							key={name}
							className={cn(
								'space-y-1.5',
								name !== 'firstName' && name !== 'lastName' && 'col-span-2'
							)}
						>
							<div className='flex items-center justify-between gap-3'>
								<span className='text-[11px] leading-4 font-semibold tracking-wider text-text-secondary uppercase'>
									{AUTH_FIELDS[name].label}
								</span>
								{mode === 'login' && name === 'password' && (
									<div className='relative text-xs font-medium'>
										<span className='invisible'>Forgot password?</span>
										<Skeleton className='absolute inset-x-0 top-1/2 h-3 -translate-y-1/2' />
									</div>
								)}
							</div>
							<Skeleton className='h-11 rounded-lg' />
						</div>
					))}
				</div>
				<ButtonSkeleton className='flex w-full'>
					{content.buttonText}
				</ButtonSkeleton>
			</div>
			<p aria-hidden='true' className='mt-4 text-center text-sm leading-6'>
				<span className='rounded-sm bg-surface-hover text-transparent box-decoration-clone motion-safe:animate-pulse'>
					{content.footerText}
				</span>{' '}
				<span className='rounded-sm bg-surface-hover font-medium text-transparent box-decoration-clone motion-safe:animate-pulse'>
					{content.footerLabel}
				</span>
			</p>
		</section>
	)
}
