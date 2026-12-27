import type { IApiBaseEntity } from './api.types'
import type { IUser } from './user.types'
import type { IWidget } from './widget.types'
import type { EWorkspaceAccessRole } from './workspace-member.types'
import type { IWorkspaceSettings } from './workspace-settings.types'

export type TWorkspaceParams = {
	workspaceId: IWorkspace['id']
}

export interface IWorkspace extends IApiBaseEntity {
	title: string
	description: string | null
	userId: IUser['id']
}

export interface IWorkspaceWithRole extends IWorkspace {
	role: EWorkspaceAccessRole | null
}

export interface IWorkspaceWithWidget extends IWorkspace {
	widget: IWidget | null
	settings: IWorkspaceSettings
}

export type TCreateWorkspaceRequest = Pick<IWorkspace, 'title'> &
	Partial<Pick<IWorkspace, 'description'>>

export type TUpdateWorkspaceRequest = Partial<TCreateWorkspaceRequest>

export type TTransferWorkspaceOwnershipRequest = Pick<IWorkspace, 'userId'>
