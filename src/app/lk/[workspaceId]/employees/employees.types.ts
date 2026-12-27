import type { IWorkspaceInvitation, IWorkspaceMemberWithUser } from '@/types'

export type TEmployeesView = 'members' | 'invitations'

export interface IEmployeeTableProps {
	view: TEmployeesView
}

export type TEmployeeRow = IWorkspaceMemberWithUser | IWorkspaceInvitation
