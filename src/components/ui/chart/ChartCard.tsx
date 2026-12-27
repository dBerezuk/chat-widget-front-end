import type { ReactNode } from 'react'

import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import type { IChartCardProps } from './chart.types'

interface IChartCardContainerProps extends IChartCardProps {
	isLoading?: boolean
	children: ReactNode
}

export function ChartCard({
	title,
	description,
	isLoading,
	children
}: IChartCardContainerProps) {
	return (
		<section className='min-w-0 rounded-xl border border-border bg-background/45 p-4 sm:p-5'>
			<div className='relative w-fit max-w-full'>
				<h2 className={cn('font-semibold', isLoading && 'invisible')}>
					{title}
				</h2>
				{isLoading && (
					<Skeleton className='absolute top-1/2 left-0 h-4 w-full -translate-y-1/2' />
				)}
			</div>
			{description && (
				<div className='relative mt-1 w-fit max-w-full'>
					<p
						className={cn('text-xs text-text-muted', isLoading && 'invisible')}
					>
						{description}
					</p>
					{isLoading && (
						<Skeleton className='absolute top-1/2 left-0 h-3 w-full -translate-y-1/2' />
					)}
				</div>
			)}
			{children}
		</section>
	)
}
