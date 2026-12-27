import { api } from '@/api'
import type {
	IAccessTokenResponse,
	IAuthResponse,
	TForgotPasswordRequest,
	TLoginRequest,
	TRegisterRequest,
	TResetPasswordRequest
} from '@/types'

import { cookieService } from './cookie.service'

class AuthService {
	private readonly path = '/auth'
	private refreshPromise?: Promise<IAccessTokenResponse>

	async register(payload: TRegisterRequest) {
		const { data } = await api.post<IAuthResponse>(
			`${this.path}/register`,
			payload
		)

		cookieService.set('accessToken', data.accessToken)

		return data
	}

	async login(payload: TLoginRequest) {
		const { data } = await api.post<IAuthResponse>(
			`${this.path}/login`,
			payload
		)

		cookieService.set('accessToken', data.accessToken)

		return data
	}

	refresh() {
		this.refreshPromise ??= api
			.post<IAccessTokenResponse>(`${this.path}/refresh`)
			.then(({ data }) => {
				cookieService.set('accessToken', data.accessToken)

				return data
			})
			.finally(() => {
				this.refreshPromise = undefined
			})

		return this.refreshPromise
	}

	async logout() {
		await api.post(`${this.path}/logout`)

		cookieService.remove('accessToken')
	}

	async forgotPassword(payload: TForgotPasswordRequest) {
		await api.post(`${this.path}/forgot-password`, payload)
	}

	async resetPassword(payload: TResetPasswordRequest) {
		await api.post(`${this.path}/reset-password`, payload)
	}
}

export const authService = new AuthService()
