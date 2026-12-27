import { Skeleton } from '@/components/ui'
import { cn } from '@/utils'

export function MessageHistorySkeleton() {
	return (
		<div className='mt-auto'>
			<Skeleton className='mx-auto mb-5 h-6 w-24 rounded-full' />
			<ul className='space-y-4'>
				{Array.from({ length: 3 }, (_, index) => {
					const isOwn = index === 1

					return (
						<li
							key={index}
							className={cn(
								'flex items-start gap-2.5',
								isOwn && 'flex-row-reverse'
							)}
						>
							<Skeleton className='size-8 shrink-0 rounded-full' />
							<div
								className={cn(
									'flex w-1/2 min-w-0 flex-col gap-1.5',
									isOwn && 'items-end'
								)}
							>
								<Skeleton className='h-4 w-14' />
								<Skeleton
									className={cn(
										'h-9 rounded-xl',
										isOwn ? 'w-2/3 rounded-br-sm' : 'w-4/5 rounded-bl-sm'
									)}
								/>
							</div>
						</li>
					)
				})}
			</ul>
		</div>
	)
}
