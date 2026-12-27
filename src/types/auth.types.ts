import type { IUser } from './user.types'

export type TAuthMode =
	'login' | 'register' | 'forgot-password' | 'reset-password'

export interface IAccessTokenResponse {
	accessToken: string
}

export interface IAuthResponse extends IAccessTokenResponse {
	user: IUser
}

export type TLoginRequest = Pick<IUser, 'email'> & {
	password: string
}

export type TRegisterRequest = TLoginRequest &
	Pick<IUser, 'firstName' | 'lastName'>

export type TForgotPasswordRequest = Pick<TLoginRequest, 'email'>

export type TResetPasswordRequest = Pick<TLoginRequest, 'password'> & {
	token: string
}
