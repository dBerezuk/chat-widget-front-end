import { Skeleton } from '@/components/ui/skeleton'

import type { IChartCardProps } from '../chart.types'
import { ChartCard } from '../ChartCard'

import { DonutPlotSkeleton } from './DonutPlotSkeleton'

interface IDonutChartSkeletonProps extends IChartCardProps {
	labels: string[]
	centerLabel: string
}

export function DonutChartSkeleton({
	title,
	description,
	labels,
	centerLabel
}: IDonutChartSkeletonProps) {
	return (
		<ChartCard title={title} description={description} isLoading>
			<div className='relative mt-4'>
				<DonutPlotSkeleton />
				<div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
					<div className='flex h-8 items-center'>
						<Skeleton className='h-6 w-4' />
					</div>
					<div className='flex h-4 items-center'>
						<Skeleton className='h-3 w-fit text-xs'>
							<span className='invisible'>{centerLabel}</span>
						</Skeleton>
					</div>
				</div>
			</div>
			<div className='mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2'>
				{labels.map(label => (
					<div key={label} className='flex h-4 items-center gap-2'>
						<Skeleton className='size-2 rounded-full' />
						<Skeleton className='h-3 w-fit text-xs'>
							<span className='invisible'>{label}</span>
						</Skeleton>
						<Skeleton className='h-3 w-2' />
					</div>
				))}
			</div>
		</ChartCard>
	)
}
