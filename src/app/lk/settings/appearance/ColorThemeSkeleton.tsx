import { Skeleton } from '@/components/ui'

import { ACCENT_COLORS } from './appearance.data'

export function ColorThemeSkeleton() {
	return (
		<div role='status' aria-label='Loading appearance settings'>
			<Skeleton className='h-4 w-24' />
			<Skeleton className='mt-2 h-5 w-80 max-w-full' />

			<div className='mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3'>
				{ACCENT_COLORS.map(color => (
					<div
						key={color.value}
						className='overflow-hidden rounded-2xl border border-border bg-surface shadow-xs'
					>
						<div className='border-b border-border/60 bg-surface-hover/40 px-5 pt-5 pb-4'>
							<div className='mx-auto max-w-56 rounded-xl border border-border/70 bg-surface p-3 shadow-sm'>
								<div className='mb-3 flex items-center gap-2 border-b border-border/60 pb-2.5'>
									<Skeleton className='size-6 rounded-lg' />
									<Skeleton className='h-1.5 w-14 rounded-full' />
									<Skeleton className='ml-auto size-1.5 rounded-full' />
								</div>
								<div className='mr-7 space-y-1.5 rounded-lg rounded-bl-sm bg-surface-hover/50 p-2.5'>
									<Skeleton className='h-1 w-4/5 rounded-full' />
									<Skeleton className='h-1 w-1/2 rounded-full' />
								</div>
								<div className='mt-2 ml-8 space-y-1.5 rounded-lg rounded-br-sm bg-surface-hover/50 p-2.5'>
									<Skeleton className='h-1 w-4/5 rounded-full' />
									<Skeleton className='h-1 w-3/5 rounded-full' />
								</div>
							</div>
						</div>

						<div className='flex items-start gap-3 p-4'>
							<Skeleton className='mt-1 size-3 shrink-0 rounded-full' />
							<div className='min-w-0 flex-1'>
								<Skeleton className='h-5 w-24 max-w-full' />
								<Skeleton className='mt-1 h-5 w-full' />
							</div>
							<Skeleton className='size-5 shrink-0 rounded-md' />
						</div>
					</div>
				))}
			</div>
			<Skeleton className='mt-4 h-4 w-52 max-w-full' />
		</div>
	)
}
