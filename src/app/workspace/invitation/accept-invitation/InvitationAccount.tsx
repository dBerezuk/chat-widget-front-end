import { Avatar, Heading, Skeleton } from '@/components/ui'
import type { IUser } from '@/types'

interface IInvitationAccountProps {
	name?: string
	email?: IUser['email']
	isLoading: boolean
}

export function InvitationAccount({
	name,
	email,
	isLoading
}: IInvitationAccountProps) {
	return (
		<div>
			<Heading title='Joining as' variant='caption' as='h2' />
			<div className='flex min-h-17 items-center gap-3 rounded-xl border border-border bg-background px-3 py-3'>
				{isLoading ? (
					<>
						<Skeleton className='size-9 shrink-0 rounded-full' />
						<div
							role='status'
							aria-label='Loading account'
							className='min-w-0 flex-1'
						>
							<div className='flex h-5 items-center'>
								<Skeleton className='h-4 w-28 max-w-full' />
							</div>
							<div className='flex h-5 items-center'>
								<Skeleton className='h-3 w-40 max-w-full' />
							</div>
						</div>
					</>
				) : email ? (
					<>
						<Avatar name={name} />
						<div className='min-w-0 flex-1'>
							<p className='truncate text-sm font-semibold'>{name}</p>
							<p className='truncate text-xs leading-5 text-text-secondary'>
								{email}
							</p>
						</div>
					</>
				) : (
					<p className='text-sm text-text-secondary'>
						Sign in with the invited account to continue.
					</p>
				)}
			</div>
		</div>
	)
}
