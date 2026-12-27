import { ButtonSkeleton, Skeleton } from '@/components/ui'

import { CurrentWorkspaceOwner } from './CurrentWorkspaceOwner'
import { NewWorkspaceOwner } from './NewWorkspaceOwner'
import { WorkspaceOwnershipNotice } from './WorkspaceOwnershipNotice'

export function WorkspaceOwnershipSkeleton() {
	return (
		<div
			role='status'
			aria-label='Loading workspace ownership'
			className='space-y-6'
		>
			<div className='max-w-md space-y-5'>
				<CurrentWorkspaceOwner />
				<NewWorkspaceOwner>
					<Skeleton className='h-11 rounded-lg lg:h-9' />
				</NewWorkspaceOwner>
				<WorkspaceOwnershipNotice />
			</div>
			<div className='border-t border-border pt-6'>
				<ButtonSkeleton>Transfer ownership</ButtonSkeleton>
			</div>
		</div>
	)
}
