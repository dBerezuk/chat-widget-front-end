import { Mail, Users } from 'lucide-react'

import type { IDropdownOption } from '@/components/ui'

import type { TEmployeesView } from '../employees.types'

export const EMPLOYEE_VIEWS: IDropdownOption<TEmployeesView>[] = [
	{ value: 'members', label: 'All employees', icon: Users },
	{ value: 'invitations', label: 'Invited employees', icon: Mail }
]
