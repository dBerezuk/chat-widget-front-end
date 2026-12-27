import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

interface ITableIdentitySkeletonProps {
	iconClassName?: string
}

export function TableIdentitySkeleton({
	iconClassName
}: ITableIdentitySkeletonProps) {
	return (
		<div className='flex items-center gap-2.5'>
			<Skeleton className={cn('size-9 shrink-0 rounded-full', iconClassName)} />
			<div className='min-w-0'>
				<div className='flex h-5 items-center'>
					<Skeleton className='h-4 w-24 max-w-full' />
				</div>
				<div className='flex h-4 items-center'>
					<Skeleton className='h-3 w-10' />
				</div>
			</div>
		</div>
	)
}
