import { Dropdown } from '@/components/ui'
import { EWorkspaceMemberRole, type IWorkspaceMemberWithUser } from '@/types'
import { concatStrings } from '@/utils'

import { EMPLOYEE_ROLES } from './employee-role.data'
import { useEmployeeRole } from './useEmployeeRole'

interface IEmployeeRoleSelectProps {
	member: IWorkspaceMemberWithUser
}

export function EmployeeRoleSelect({ member }: IEmployeeRoleSelectProps) {
	const { onChangeRole, isPending } = useEmployeeRole(member)

	return (
		<Dropdown
			variant='mini'
			value={member.role}
			options={EMPLOYEE_ROLES}
			label={`Role for ${concatStrings(member.user.firstName, member.user.lastName)}`}
			onChange={onChangeRole}
			isLoading={isPending}
			triggerClassName={
				member.role === EWorkspaceMemberRole.ADMIN
					? 'bg-primary-soft text-primary hover:bg-primary/15'
					: undefined
			}
		/>
	)
}
