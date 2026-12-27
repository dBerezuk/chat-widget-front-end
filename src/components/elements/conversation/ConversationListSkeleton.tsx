import { Skeleton } from '@/components/ui'

interface IConversationListSkeletonProps {
	count?: number
}

export function ConversationListSkeleton({
	count = 3
}: IConversationListSkeletonProps) {
	return (
		<div role='status' aria-label='Loading conversations' className='space-y-1'>
			{Array.from({ length: count }, (_, index) => (
				<div
					key={index}
					className='flex items-center gap-2.5 rounded-lg px-2.5 py-3'
				>
					<Skeleton className='size-9 shrink-0 rounded-full' />
					<div className='min-w-0 flex-1'>
						<div className='flex h-5 items-center justify-between gap-2'>
							<Skeleton className='h-4 w-28' />
							<Skeleton className='h-3 w-8' />
						</div>
						<div className='mt-1 flex h-5 items-center gap-1.5'>
							<Skeleton className='h-3 min-w-0 flex-1' />
							<Skeleton className='h-5 w-11 shrink-0 rounded-full' />
						</div>
					</div>
				</div>
			))}
		</div>
	)
}
