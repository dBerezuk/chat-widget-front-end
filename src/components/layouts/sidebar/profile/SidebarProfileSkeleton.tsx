import { Skeleton } from '@/components/ui'

export function SidebarProfileSkeleton() {
	return (
		<div
			role='status'
			className='flex min-h-13 items-center gap-2.5 px-2 py-1.5'
		>
			<span className='sr-only'>Loading profile</span>
			<Skeleton className='size-9 shrink-0 rounded-full' />

			<div className='min-w-0 flex-1 space-y-0.5'>
				<div className='flex h-5 items-center'>
					<Skeleton className='h-3 w-24 max-w-full' />
				</div>

				<div className='flex h-4 items-center'>
					<Skeleton className='h-2.5 w-32 max-w-full' />
				</div>
			</div>

			<Skeleton className='size-4 shrink-0' />
		</div>
	)
}
