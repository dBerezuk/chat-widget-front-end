import type { IApiBaseEntity } from './api.types'

export enum EChatLanguage {
	EN = 'EN',
	UK = 'UK',
	RU = 'RU'
}

export interface IUserSettings extends IApiBaseEntity {
	userId: string
	chatLanguage: EChatLanguage
	telegramId: string | null
	telegramUsername: string | null
	isTelegramNotificationsEnabled: boolean
}

export type TUpdateUserSettingsRequest = Partial<
	Pick<IUserSettings, 'chatLanguage' | 'isTelegramNotificationsEnabled'>
>
