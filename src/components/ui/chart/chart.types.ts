export type TChartColor = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface IChartCardProps {
	title: string
	description?: string
}

export interface IAreaChartSeries {
	name: string
	data: number[]
	color: TChartColor
}

export interface IDonutChartItem {
	label: string
	value: number
	color: TChartColor
}
