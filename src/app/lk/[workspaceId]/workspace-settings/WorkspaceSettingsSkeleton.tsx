import { ButtonSkeleton, Skeleton } from '@/components/ui'

export function WorkspaceSettingsSkeleton() {
	return (
		<div
			role='status'
			aria-label='Loading workspace settings'
			className='space-y-6'
		>
			{['title', 'description'].map(field => (
				<div key={field} className='space-y-1.5'>
					<Skeleton className='h-4 w-28' />
					<Skeleton
						className={
							field === 'description' ? 'h-28 rounded-lg' : 'h-11 rounded-lg'
						}
					/>
				</div>
			))}

			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Save changes</ButtonSkeleton>
			</div>
		</div>
	)
}
