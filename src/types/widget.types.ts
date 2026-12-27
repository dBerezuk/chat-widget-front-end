import type { IApiBaseEntity } from './api.types'
import type { IJsonObject } from './json.types'
import type { IWorkspace } from './workspace.types'

export interface IWidget extends IApiBaseEntity {
	publicKey: string
	allowedDomains: string[]
	isActive: boolean
	settings: IJsonObject
	workspaceId: IWorkspace['id']
}

export type TPublicWidget = Pick<IWidget, 'settings' | 'allowedDomains'>

export type TUpdateWidgetRequest = Partial<
	Pick<IWidget, 'allowedDomains' | 'isActive' | 'settings'>
>
