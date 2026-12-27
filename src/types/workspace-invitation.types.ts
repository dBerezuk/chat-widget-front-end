import type { IApiBaseEntity } from './api.types'
import type { IUser } from './user.types'
import type { IWorkspaceMember } from './workspace-member.types'
import type { IWorkspace } from './workspace.types'

export interface IWorkspaceInvitation extends Pick<IApiBaseEntity, 'id'> {
	email: IUser['email']
	role: IWorkspaceMember['role']
	expiresAt: string
	workspaceId: IWorkspace['id']
}

export type TSendWorkspaceInvitationRequest = Pick<
	IWorkspaceInvitation,
	'email' | 'role'
>

export interface IWorkspaceInvitationTokenRequest {
	token: string
}

export interface IWorkspaceInvitationPreview {
	workspaceTitle: IWorkspace['title']
	role: IWorkspaceInvitation['role']
}
