import { Avatar, Heading, Skeleton } from '@/components/ui'
import type { IUser } from '@/types'
import { concatStrings } from '@/utils'

interface ICurrentWorkspaceOwnerProps {
	user?: Pick<IUser, 'firstName' | 'lastName' | 'email'>
}

export function CurrentWorkspaceOwner({ user }: ICurrentWorkspaceOwnerProps) {
	return (
		<div>
			<Heading title='Current owner' variant='caption' as='h3' />
			<div className='flex items-center gap-3 rounded-xl border border-border bg-surface-hover/30 p-4'>
				{user ? (
					<Avatar name={user.firstName} />
				) : (
					<Skeleton className='size-9 shrink-0 rounded-full' />
				)}
				<div className='min-w-0 flex-1'>
					{user ? (
						<>
							<p className='truncate text-sm leading-5 font-medium'>
								{concatStrings(user.firstName, user.lastName)}
							</p>
							<p className='mt-0.5 truncate text-xs leading-4 text-text-muted'>
								{user.email}
							</p>
						</>
					) : (
						<>
							<div className='flex h-5 items-center'>
								<Skeleton className='h-3.5 w-32 max-w-full' />
							</div>
							<div className='mt-0.5 flex h-4 items-center'>
								<Skeleton className='h-3 w-48 max-w-full' />
							</div>
						</>
					)}
				</div>
			</div>
		</div>
	)
}
