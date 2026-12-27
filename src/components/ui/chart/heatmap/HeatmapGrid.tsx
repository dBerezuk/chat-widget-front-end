import { Skeleton } from '@/components/ui/skeleton'

import type { IHeatmapChartProps } from './heatmap.types'
import { getHeatmapColor } from './heatmap.util'
import { HeatmapLegend } from './HeatmapLegend'

type THeatmapGridProps = Pick<
	IHeatmapChartProps,
	'columns' | 'rows' | 'valueLabel' | 'labelInterval'
> & {
	isLoading?: boolean
}

export function HeatmapGrid({
	columns,
	rows,
	valueLabel,
	labelInterval = 1,
	isLoading = false
}: THeatmapGridProps) {
	const max = Math.max(0, ...rows.flatMap(row => row.values))

	return (
		<div className='mt-4'>
			<div className='overflow-x-auto'>
				<table
					aria-label={valueLabel}
					aria-hidden={isLoading || undefined}
					className='w-full min-w-[760px] table-fixed border-separate border-spacing-1 text-xs text-text-muted'
				>
					<thead>
						<tr>
							<th className='w-12' />
							{columns.map((column, index) => (
								<th
									key={column}
									scope='col'
									className='h-5 text-center text-[10px] font-normal whitespace-nowrap'
								>
									<span
										className={index % labelInterval ? 'sr-only' : undefined}
									>
										{column}
									</span>
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{rows.map(row => (
							<tr key={row.label}>
								<th scope='row' className='pr-2 text-left font-medium'>
									{row.label}
								</th>
								{columns.map((column, index) => {
									const value = row.values[index] ?? 0
									const intensity =
										value > 0 && max > 0 ? 20 + (value / max) * 80 : 0

									return (
										<td key={column} className='p-0'>
											{isLoading ? (
												<Skeleton className='h-8 w-full rounded-sm' />
											) : (
												<div
													className='h-8 rounded-sm'
													style={{
														backgroundColor: getHeatmapColor(intensity)
													}}
													title={`${row.label} ${column}: ${value} ${valueLabel}`}
												>
													<span className='sr-only'>{value}</span>
												</div>
											)}
										</td>
									)
								})}
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<HeatmapLegend isLoading={isLoading} />
		</div>
	)
}
