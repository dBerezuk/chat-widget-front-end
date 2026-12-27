import dayjs from 'dayjs'

import { Badge, type ITableColumn } from '@/components/ui'
import type { IWorkspaceMemberWithUser } from '@/types'

import { EmployeeRole, EmployeeRoleSelect } from '../employee-role'
import { EmployeeIdentity } from '../EmployeeIdentity'
import { RemoveEmployee } from '../remove-employee'

export const EMPLOYEE_COLUMNS = (
	ownerId?: IWorkspaceMemberWithUser['userId']
): ITableColumn<IWorkspaceMemberWithUser>[] => [
	{
		key: 'employee',
		title: 'Employee',
		render: member => <EmployeeIdentity user={member.user} />
	},
	{
		key: 'role',
		title: 'Role',
		className: 'w-[18%]',
		render: member =>
			ownerId && member.userId !== ownerId ? (
				<EmployeeRoleSelect member={member} />
			) : (
				<EmployeeRole role={member.role} />
			)
	},
	{
		key: 'joined',
		title: 'Joined date',
		className: 'w-[24%]',
		render: member => (
			<time dateTime={member.createdAt}>
				{dayjs(member.createdAt).format('MMM D, YYYY')}
			</time>
		)
	},
	{
		key: 'status',
		title: 'Status',
		className: 'w-[18%]',
		render: () => <Badge variant='success'>Active</Badge>
	},
	{
		key: 'actions',
		title: 'Actions',
		className: 'w-20 text-right',
		render: member => <RemoveEmployee employee={member} />
	}
]
