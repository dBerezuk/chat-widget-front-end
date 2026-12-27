import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import type { TTabsSkeletonProps } from './tabs.types'

export function TabsSkeleton({
	items,
	listClassName,
	panelClassName,
	children
}: TTabsSkeletonProps) {
	return (
		<>
			<ul
				className={cn(
					'grid auto-cols-fr grid-flow-col list-none gap-1 rounded-xl bg-background p-1',
					listClassName
				)}
				aria-hidden='true'
			>
				{items.map(({ value, label, icon }) => (
					<li
						key={value}
						className='flex h-11 min-w-0 items-center justify-center gap-1 rounded-lg px-1 text-xs font-medium lg:h-9'
					>
						{icon && <Skeleton className='size-3.5 shrink-0' />}
						<div className='relative min-w-0'>
							<span className='invisible block truncate'>{label}</span>
							<Skeleton className='absolute inset-x-0 top-1/2 h-3 -translate-y-1/2' />
						</div>
					</li>
				))}
			</ul>
			<div className={cn('mt-6', panelClassName)}>{children}</div>
		</>
	)
}
