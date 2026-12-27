import type { PropsWithChildren } from 'react'

import { Heading } from '@/components/ui'

export function NewWorkspaceOwner({ children }: PropsWithChildren) {
	return (
		<div>
			<Heading title='New owner' variant='caption' as='h3' />
			<div className='min-h-11 lg:min-h-10'>
				{children || (
					<p className='text-sm leading-5 text-text-secondary'>
						Invite a member and wait for them to join before transferring
						ownership.
					</p>
				)}
			</div>
		</div>
	)
}
