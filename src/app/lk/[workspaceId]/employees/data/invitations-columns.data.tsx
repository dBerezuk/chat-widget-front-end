import dayjs from 'dayjs'
import { Mail } from 'lucide-react'

import type { ITableColumn } from '@/components/ui'
import type { IWorkspaceInvitation } from '@/types'

import { EmployeeRole } from '../employee-role'
import { InvitationStatus } from '../InvitationStatus'
import { RemoveEmployee } from '../remove-employee'

export const INVITATION_COLUMNS: ITableColumn<IWorkspaceInvitation>[] = [
	{
		key: 'email',
		title: 'Email address',
		render: invitation => (
			<div className='flex min-w-0 items-center gap-3'>
				<span
					className='flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-hover text-text-muted'
					aria-hidden='true'
				>
					<Mail className='size-4' strokeWidth={1.7} />
				</span>

				<span className='truncate font-medium text-text-primary'>
					{invitation.email}
				</span>
			</div>
		)
	},
	{
		key: 'role',
		title: 'Role',
		className: 'w-[18%]',
		render: invitation => <EmployeeRole role={invitation.role} />
	},
	{
		key: 'expires',
		title: 'Expires on',
		className: 'w-[24%]',
		render: invitation => (
			<time dateTime={invitation.expiresAt}>
				{dayjs(invitation.expiresAt).format('MMM D, YYYY')}
			</time>
		)
	},
	{
		key: 'status',
		title: 'Status',
		className: 'w-[18%]',
		render: invitation => <InvitationStatus expiresAt={invitation.expiresAt} />
	},
	{
		key: 'actions',
		title: 'Actions',
		className: 'w-20 text-right',
		render: invitation => <RemoveEmployee employee={invitation} />
	}
]
