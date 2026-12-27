'use client'

import type { ApexOptions } from 'apexcharts'
import { Suspense } from 'react'

import { Chart } from '../Chart'
import type { IAreaChartSeries, IChartCardProps } from '../chart.types'
import { ChartCard } from '../ChartCard'
import { useChartOptions } from '../hooks'

import { AreaPlotSkeleton } from './AreaPlotSkeleton'

interface IAreaChartProps extends IChartCardProps {
	categories: string[]
	series: IAreaChartSeries[]
}

export function AreaChart({
	title,
	description,
	categories,
	series
}: IAreaChartProps) {
	const { theme, options } = useChartOptions()
	const chartOptions: ApexOptions = {
		...options,
		colors: series.map(item => theme[item.color]),
		stroke: { curve: 'smooth', width: 2 },
		markers: { size: categories.length === 1 ? 4 : 0 },
		fill: { type: 'solid', opacity: 0.12 },
		xaxis: {
			categories,
			tickAmount: Math.max(1, Math.min(categories.length - 1, 6)),
			axisBorder: { show: false },
			axisTicks: { show: false },
			labels: { rotate: 0, hideOverlappingLabels: true }
		},
		yaxis: { min: 0, forceNiceScale: true, decimalsInFloat: 0 },
		legend: {
			...options.legend,
			showForSingleSeries: true,
			position: 'top',
			horizontalAlign: 'left',
			itemMargin: { horizontal: 5, vertical: 4 }
		},
		tooltip: { ...options.tooltip, shared: true, intersect: false }
	}

	return (
		<ChartCard title={title} description={description}>
			<div className='mt-4 h-60 [&_.apexcharts-legend]:top-1! [&_.apexcharts-legend]:left-0! [&_.apexcharts-legend-text]:pl-5!'>
				<Suspense
					fallback={
						<AreaPlotSkeleton
							labels={series.map(item => item.name)}
							tickCount={Math.min(categories.length, 7)}
						/>
					}
				>
					<Chart
						type='area'
						options={chartOptions}
						series={series.map(({ name, data }) => ({ name, data }))}
						height={240}
						width='100%'
					/>
				</Suspense>
			</div>
		</ChartCard>
	)
}
