import axios from 'axios'

import { IS_SERVER } from '@/constants'
import { authService, cookieService } from '@/services'
import type { IAuthRequestConfig } from '@/types'

import { handleAxiosError } from './handle-axios-error.api'

const config = {
	baseURL: process.env.NEXT_PUBLIC_API_URL,
	withCredentials: true
}

export const api = axios.create(config)
export const apiWithAuth = axios.create(config)

apiWithAuth.interceptors.request.use(request => {
	if (IS_SERVER) {
		throw new Error('Authenticated API requests must be made in the browser')
	}

	const accessToken = cookieService.get('accessToken')

	if (accessToken) {
		request.headers.set('Authorization', `Bearer ${accessToken}`)
	}

	return request
})

api.interceptors.response.use(undefined, handleAxiosError)

apiWithAuth.interceptors.response.use(undefined, async (error: unknown) => {
	if (!axios.isAxiosError(error)) {
		return handleAxiosError(error)
	}

	const request = error.config as IAuthRequestConfig | undefined

	if (error.response?.status === 401 && request && !request.isRetry) {
		request.isRetry = true

		try {
			await authService.refresh()

			return apiWithAuth.request(request)
		} catch (refreshError) {
			cookieService.remove('accessToken')

			throw refreshError
		}
	}

	return handleAxiosError(error)
})
