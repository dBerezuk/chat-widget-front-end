import { Avatar } from '@/components/ui'
import type { IWorkspaceMemberWithUser } from '@/types'
import { concatStrings } from '@/utils'

interface IEmployeeIdentityProps {
	user: IWorkspaceMemberWithUser['user']
}

export function EmployeeIdentity({ user }: IEmployeeIdentityProps) {
	return (
		<div className='flex min-w-0 items-center gap-3'>
			<Avatar name={user.firstName} />

			<div className='min-w-0'>
				<p className='truncate font-medium text-text-primary'>
					{concatStrings(user.firstName, user.lastName)}
				</p>
				<p className='mt-1 truncate text-xs text-text-muted'>{user.email}</p>
			</div>
		</div>
	)
}
