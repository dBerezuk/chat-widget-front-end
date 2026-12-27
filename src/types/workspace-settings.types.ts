import type { IApiBaseEntity } from './api.types'

export enum EWeekDay {
	MONDAY = 'MONDAY',
	TUESDAY = 'TUESDAY',
	WEDNESDAY = 'WEDNESDAY',
	THURSDAY = 'THURSDAY',
	FRIDAY = 'FRIDAY',
	SATURDAY = 'SATURDAY',
	SUNDAY = 'SUNDAY'
}

export interface IWorkspaceSettings extends IApiBaseEntity {
	workspaceId: string
	startTime: string
	endTime: string
	daysOff: EWeekDay[]
}

export type TUpdateWorkspaceSettingsRequest = Partial<
	Pick<IWorkspaceSettings, 'startTime' | 'endTime' | 'daysOff'>
>
