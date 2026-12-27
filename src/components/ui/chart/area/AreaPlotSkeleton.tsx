import { Skeleton } from '@/components/ui/skeleton'

interface IAreaPlotSkeletonProps {
	labels: string[]
	tickCount?: number
}

export function AreaPlotSkeleton({
	labels,
	tickCount = 7
}: IAreaPlotSkeletonProps) {
	return (
		<div className='relative h-60'>
			<div className='absolute top-1 left-[15px] flex h-6 items-center gap-2.5'>
				{labels.map(label => (
					<div key={label} className='flex items-center gap-1.5'>
						<Skeleton className='size-4 rounded-full' />
						<Skeleton className='h-[15px] w-fit text-xs'>
							<span className='invisible'>{label}</span>
						</Skeleton>
					</div>
				))}
			</div>
			<div className='absolute top-[54px] right-[31.5px] bottom-[39.5px] left-[43.5px] flex flex-col justify-between'>
				{Array.from({ length: 4 }, (_, index) => (
					<div key={index} className='relative h-0'>
						<Skeleton className='absolute -top-[7px] right-full mr-2.5 h-[13px] w-[7px]' />
						<div className='absolute inset-x-0 top-[0.5px] -translate-y-1/2 border-t border-dashed border-border' />
					</div>
				))}
			</div>
			<div className='absolute top-[212.5px] right-[11.5px] left-[23.5px] flex justify-between gap-2'>
				{Array.from({ length: tickCount }, (_, index) => (
					<Skeleton key={index} className='h-[15px] w-10' />
				))}
			</div>
		</div>
	)
}
