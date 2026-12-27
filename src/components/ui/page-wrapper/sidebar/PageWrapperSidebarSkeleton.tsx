import { Skeleton } from '../../skeleton'

interface IPageWrapperSidebarSkeletonProps {
	count?: number
}

export function PageWrapperSidebarSkeleton({
	count = 4
}: IPageWrapperSidebarSkeletonProps) {
	return (
		<div className='space-y-1' role='status' aria-label='Loading page menu'>
			{Array.from({ length: count }, (_, index) => (
				<Skeleton key={index} className='h-11 rounded-lg lg:h-9' />
			))}
		</div>
	)
}
