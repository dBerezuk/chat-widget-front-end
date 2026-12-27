import { Skeleton } from '@/components/ui/skeleton'

import { getHeatmapColor } from './heatmap.util'

interface IHeatmapLegendProps {
	isLoading: boolean
}

const INTENSITIES = [0, 25, 50, 75, 100]

export function HeatmapLegend({ isLoading }: IHeatmapLegendProps) {
	return (
		<div className='mt-3 flex h-4 items-center justify-end gap-2 text-xs text-text-muted'>
			<div className='relative'>
				<span className={isLoading ? 'invisible' : undefined}>Less</span>
				{isLoading && (
					<Skeleton className='absolute top-1/2 left-0 h-3 w-full -translate-y-1/2' />
				)}
			</div>
			<div className='flex gap-1'>
				{INTENSITIES.map(intensity =>
					isLoading ? (
						<Skeleton key={intensity} className='size-3.5 rounded-xs' />
					) : (
						<span
							key={intensity}
							className='size-3.5 rounded-xs'
							style={{ backgroundColor: getHeatmapColor(intensity) }}
						/>
					)
				)}
			</div>
			<div className='relative'>
				<span className={isLoading ? 'invisible' : undefined}>More</span>
				{isLoading && (
					<Skeleton className='absolute top-1/2 left-0 h-3 w-full -translate-y-1/2' />
				)}
			</div>
		</div>
	)
}
