import { cn } from '@/utils'

import { STATUS_BANNER_VARIANTS } from './status-banner.data'
import type { IStatusBannerProps } from './status-banner.types'
import { getVariant } from './status-banner.util'

export function StatusBanner({
	variant,
	error,
	title,
	description,
	children,
	className,
	...props
}: IStatusBannerProps) {
	const { icon: Icon, ...content } =
		STATUS_BANNER_VARIANTS[variant ?? getVariant(error)]

	return (
		<section
			{...props}
			role='status'
			className={cn(
				'flex min-h-56 flex-col items-center justify-center rounded-xl bg-background/45 p-6 text-center',
				className
			)}
		>
			<div className='mb-4 flex size-12 items-center justify-center rounded-xl bg-surface-hover text-text-secondary'>
				<Icon className='size-6' strokeWidth={1.6} aria-hidden='true' />
			</div>
			<h2 className='font-semibold'>{title ?? content.title}</h2>
			<p className='mt-2 max-w-md text-sm text-text-secondary'>
				{description ?? content.description}
			</p>
			{children && <div className='mt-5'>{children}</div>}
		</section>
	)
}
