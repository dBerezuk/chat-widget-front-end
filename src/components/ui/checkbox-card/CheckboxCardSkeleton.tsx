import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

interface ICheckboxCardSkeletonProps {
	label: string
	description?: string
	className?: string
}

export function CheckboxCardSkeleton({
	label,
	description,
	className
}: ICheckboxCardSkeletonProps) {
	return (
		<div
			className={cn(
				'flex gap-3 rounded-xl border border-border',
				description ? 'items-start bg-background/60 p-4' : 'items-center p-3.5',
				className
			)}
		>
			<Skeleton
				className={cn('size-5 shrink-0 rounded-md', description && 'mt-0.5')}
			/>
			<div className='min-w-0'>
				<Skeleton
					className={cn(
						'h-auto w-fit max-w-full text-sm',
						description && 'font-medium'
					)}
				>
					<span className='invisible'>{label}</span>
				</Skeleton>
				{description && (
					<Skeleton className='mt-1 h-auto w-fit max-w-full text-xs leading-5'>
						<span className='invisible'>{description}</span>
					</Skeleton>
				)}
			</div>
		</div>
	)
}
