import { Skeleton } from '@/components/ui/skeleton'

export function DonutPlotSkeleton() {
	return (
		<div className='flex h-48 w-full items-center justify-center'>
			<Skeleton className='aspect-square h-auto w-45 max-w-full rounded-full border-[22px] border-surface-hover bg-transparent' />
		</div>
	)
}
