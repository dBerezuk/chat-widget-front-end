import type { IChartCardProps } from '../chart.types'
import { ChartCard } from '../ChartCard'

import { AreaPlotSkeleton } from './AreaPlotSkeleton'

interface IAreaChartSkeletonProps extends IChartCardProps {
	labels: string[]
	tickCount?: number
}

export function AreaChartSkeleton({
	title,
	description,
	labels,
	tickCount
}: IAreaChartSkeletonProps) {
	return (
		<ChartCard title={title} description={description} isLoading>
			<div className='mt-4'>
				<AreaPlotSkeleton labels={labels} tickCount={tickCount} />
			</div>
		</ChartCard>
	)
}
