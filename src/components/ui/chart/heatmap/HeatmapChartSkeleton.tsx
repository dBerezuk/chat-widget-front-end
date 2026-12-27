import { ChartCard } from '../ChartCard'

import type { IHeatmapChartProps } from './heatmap.types'
import { HeatmapGrid } from './HeatmapGrid'

interface IHeatmapChartSkeletonProps extends Omit<IHeatmapChartProps, 'rows'> {
	rowLabels: string[]
}

export function HeatmapChartSkeleton({
	title,
	description,
	columns,
	rowLabels,
	valueLabel,
	labelInterval
}: IHeatmapChartSkeletonProps) {
	return (
		<ChartCard title={title} description={description} isLoading>
			<HeatmapGrid
				columns={columns}
				rows={rowLabels.map(label => ({ label, values: [] }))}
				valueLabel={valueLabel}
				labelInterval={labelInterval}
				isLoading
			/>
		</ChartCard>
	)
}
