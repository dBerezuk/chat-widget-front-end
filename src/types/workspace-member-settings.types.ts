import type { IApiBaseEntity } from './api.types'
import type { IWorkspaceMember } from './workspace-member.types'
import type { IWorkspaceSettings } from './workspace-settings.types'

export interface IWorkspaceMemberSettings
	extends
		IApiBaseEntity,
		Pick<IWorkspaceSettings, 'startTime' | 'endTime' | 'daysOff'> {
	workspaceMemberId: IWorkspaceMember['id']
	isAcceptingChats: boolean
}

export type TUpdateWorkspaceMemberSettingsRequest = Partial<
	Pick<
		IWorkspaceMemberSettings,
		'startTime' | 'endTime' | 'daysOff' | 'isAcceptingChats'
	>
>
