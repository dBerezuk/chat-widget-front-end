import { Badge } from '@/components/ui'
import { EWorkspaceMemberRole, type IWorkspaceMember } from '@/types'

interface IEmployeeRoleProps {
	role: IWorkspaceMember['role']
}

export function EmployeeRole({ role }: IEmployeeRoleProps) {
	const isAdmin = role === EWorkspaceMemberRole.ADMIN

	return (
		<Badge variant={isAdmin ? 'primary' : 'neutral'}>
			{isAdmin ? 'Admin' : 'Agent'}
		</Badge>
	)
}
