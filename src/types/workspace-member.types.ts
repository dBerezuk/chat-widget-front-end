import type { IApiBaseEntity } from './api.types'
import type { IUser } from './user.types'
import type { IWorkspaceMemberSettings } from './workspace-member-settings.types'
import type { IWorkspace } from './workspace.types'

export enum EWorkspaceMemberRole {
	ADMIN = 'ADMIN',
	AGENT = 'AGENT'
}

export enum EWorkspaceAccessRole {
	OWNER = 'OWNER',
	ADMIN = EWorkspaceMemberRole.ADMIN,
	AGENT = EWorkspaceMemberRole.AGENT
}

export interface IWorkspaceMember extends IApiBaseEntity {
	role: EWorkspaceMemberRole
	userId: IUser['id']
	workspaceId: IWorkspace['id']
}

export interface IWorkspaceMemberWithSettings extends IWorkspaceMember {
	settings: IWorkspaceMemberSettings | null
}

export interface IWorkspaceMemberWithUser extends IWorkspaceMemberWithSettings {
	user: Pick<IUser, 'id' | 'firstName' | 'lastName' | 'email'>
}

export type TUpdateWorkspaceMemberRequest = Partial<
	Pick<IWorkspaceMember, 'role'>
>
