import { Skeleton } from '@/components/ui'

export function SearchResultsSkeleton() {
	return (
		<div role='status' aria-label='Searching workspaces' className='space-y-1'>
			{Array.from({ length: 3 }, (_, index) => (
				<div
					key={index}
					className='flex min-h-10 items-center gap-2.5 px-3 py-2'
				>
					<Skeleton className='size-5 shrink-0 rounded-md' />
					<Skeleton className='w-28' />
					<Skeleton className='ml-auto h-3 w-9 shrink-0' />
				</div>
			))}
		</div>
	)
}
