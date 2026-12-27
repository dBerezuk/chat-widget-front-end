import { ButtonSkeleton, Skeleton } from '@/components/ui'
import { WEEK_DAYS } from '@/constants'

export function WorkingHoursSkeleton() {
	return (
		<div role='status' aria-label='Loading working hours' className='space-y-6'>
			<div className='max-w-2xl space-y-6'>
				<div>
					<div className='grid gap-4 sm:grid-cols-2'>
						{['start', 'end'].map(time => (
							<div key={time}>
								<Skeleton className='mb-1.5 h-4 w-20' />
								<div className='flex h-11 items-center gap-2.5 rounded-lg border border-border px-4'>
									<Skeleton className='size-4 shrink-0' />
									<div className='flex-1'>
										<Skeleton className='h-4 w-12' />
									</div>
									<Skeleton className='size-4 shrink-0' />
								</div>
							</div>
						))}
					</div>
					<Skeleton className='mt-2 h-4 w-72 max-w-full' />
				</div>
				<div>
					<Skeleton className='mb-1.5 h-4 w-16' />
					<Skeleton className='mb-4 h-5 w-full max-w-lg' />
					<div className='grid grid-cols-4 gap-2 sm:grid-cols-7'>
						{WEEK_DAYS.map(day => (
							<div
								key={day.value}
								className='flex flex-col items-center gap-2 rounded-xl border border-border px-2 py-3'
							>
								<Skeleton className='size-5 rounded-md' />
								<Skeleton className='h-4 w-6' />
							</div>
						))}
					</div>
				</div>
			</div>
			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Save changes</ButtonSkeleton>
			</div>
		</div>
	)
}
