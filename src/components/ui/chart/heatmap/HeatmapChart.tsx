import { ChartCard } from '../ChartCard'

import type { IHeatmapChartProps } from './heatmap.types'
import { HeatmapGrid } from './HeatmapGrid'

export function HeatmapChart({
	title,
	description,
	columns,
	rows,
	valueLabel,
	labelInterval
}: IHeatmapChartProps) {
	return (
		<ChartCard title={title} description={description}>
			<HeatmapGrid
				columns={columns}
				rows={rows}
				valueLabel={valueLabel}
				labelInterval={labelInterval}
			/>
		</ChartCard>
	)
}
