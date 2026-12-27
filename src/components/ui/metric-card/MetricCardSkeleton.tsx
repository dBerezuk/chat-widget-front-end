import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

interface IMetricCardSkeletonProps {
	label?: string
	className?: string
}

export function MetricCardSkeleton({
	label,
	className
}: IMetricCardSkeletonProps) {
	return (
		<div
			className={cn(
				'min-w-0 rounded-xl border border-border bg-background/45 p-4',
				className
			)}
		>
			<Skeleton className='mb-3 size-9 rounded-lg' />
			<div className='relative min-h-5 text-sm'>
				{label && <span className='invisible'>{label}</span>}
				<Skeleton className='absolute top-0.5 left-0 h-4 w-20 max-w-full' />
			</div>
			<div className='mt-1 flex h-8 items-center'>
				<Skeleton className='h-6 w-5' />
			</div>
		</div>
	)
}
