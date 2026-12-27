import type { IDropdownOption } from '@/components/ui'
import { EWorkspaceMemberRole } from '@/types'

export const EMPLOYEE_ROLES: IDropdownOption<EWorkspaceMemberRole>[] = [
	{ value: EWorkspaceMemberRole.ADMIN, label: 'Admin' },
	{ value: EWorkspaceMemberRole.AGENT, label: 'Agent' }
]
