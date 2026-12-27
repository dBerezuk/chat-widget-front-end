import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

interface ISwitchSkeletonProps {
	checked?: boolean
	label?: string
}

export function SwitchSkeleton({
	checked,
	label = 'Loading switch'
}: ISwitchSkeletonProps) {
	return (
		<div
			role='status'
			aria-label={label}
			className='inline-flex shrink-0 rounded-xl border border-border/70 bg-surface p-1.5 shadow-xs'
		>
			{[false, true].map(value => (
				<div
					key={String(value)}
					className={cn(
						'flex size-9 items-center justify-center rounded-lg',
						checked === value && 'bg-primary-soft'
					)}
				>
					<Skeleton className='size-4.5 rounded-full' />
				</div>
			))}
		</div>
	)
}
