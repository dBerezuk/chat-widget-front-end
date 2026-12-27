import type { IApiBaseEntity } from './api.types'
import type { TRegisterRequest } from './auth.types'
import type { IUserSettings } from './user-settings.types'

export interface IUser extends IApiBaseEntity {
	firstName: string
	lastName: string
	email: string
	settings: IUserSettings
}

export type TUpdateUserRequest = Partial<TRegisterRequest>
