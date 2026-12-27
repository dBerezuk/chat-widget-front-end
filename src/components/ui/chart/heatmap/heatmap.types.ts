import type { IChartCardProps } from '../chart.types'

export interface IHeatmapRow {
	label: string
	values: number[]
}

export interface IHeatmapChartProps extends IChartCardProps {
	columns: string[]
	rows: IHeatmapRow[]
	valueLabel: string
	labelInterval?: number
}
