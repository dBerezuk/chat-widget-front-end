import { ButtonSkeleton, Skeleton } from '@/components/ui'

export function AccountSettingsSkeleton() {
	return (
		<div
			role='status'
			aria-label='Loading account settings'
			className='space-y-6'
		>
			<div className='grid gap-4 sm:grid-cols-2'>
				{['firstName', 'lastName'].map(field => (
					<div key={field} className='space-y-1.5'>
						<Skeleton className='h-4 w-24' />
						<Skeleton className='h-11 rounded-lg' />
					</div>
				))}
			</div>

			<div className='space-y-1.5'>
				<Skeleton className='h-4 w-28' />
				<Skeleton className='h-11 rounded-lg' />
			</div>

			<div className='space-y-2'>
				<div className='space-y-1.5'>
					<Skeleton className='h-4 w-28' />
					<Skeleton className='h-11 rounded-lg' />
				</div>

				<Skeleton className='h-4 w-64 max-w-full' />
			</div>

			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Save changes</ButtonSkeleton>
			</div>
		</div>
	)
}
