'use client'

import type { ApexOptions } from 'apexcharts'
import { Suspense } from 'react'

import { Chart } from '../Chart'
import type { IChartCardProps, IDonutChartItem } from '../chart.types'
import { ChartCard } from '../ChartCard'
import { useChartOptions } from '../hooks'

import { DonutPlotSkeleton } from './DonutPlotSkeleton'

interface IDonutChartProps extends IChartCardProps {
	items: IDonutChartItem[]
	centerLabel: string
}

export function DonutChart({
	title,
	description,
	items,
	centerLabel
}: IDonutChartProps) {
	const { theme, options } = useChartOptions()
	const total = items.reduce((sum, item) => sum + item.value, 0)
	const chartOptions: ApexOptions = {
		...options,
		colors: items.map(item => theme[item.color]),
		labels: items.map(item => item.label),
		stroke: { width: 0 },
		legend: { ...options.legend, show: false },
		plotOptions: { pie: { donut: { size: '75%' } } }
	}

	return (
		<ChartCard title={title} description={description}>
			<div className='relative mt-4 flex h-48 items-center justify-center'>
				{total > 0 ? (
					<div className='h-full w-full'>
						<Suspense fallback={<DonutPlotSkeleton />}>
							<Chart
								type='donut'
								options={chartOptions}
								series={items.map(item => item.value)}
								height={192}
								width='100%'
							/>
						</Suspense>
					</div>
				) : (
					<div className='aspect-square w-45 max-w-full rounded-full border-[22px] border-surface-hover' />
				)}
				<div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center'>
					<span className='text-2xl font-semibold tabular-nums'>{total}</span>
					<span className='text-xs text-text-muted'>{centerLabel}</span>
				</div>
			</div>
			<div className='mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-text-secondary'>
				{items.map(({ label, value, color }) => (
					<span key={label} className='flex items-center gap-2'>
						<span
							className='size-2 rounded-full'
							style={{ backgroundColor: theme[color] }}
						/>
						{label}{' '}
						<strong className='min-w-2 font-semibold text-text-primary tabular-nums'>
							{value}
						</strong>
					</span>
				))}
			</div>
		</ChartCard>
	)
}
