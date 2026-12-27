import { isAxiosError, isCancel } from 'axios'
import { toast } from 'sonner'

import { IS_SERVER } from '@/constants'
import type { IApiErrorResponse } from '@/types'

export function handleAxiosError(error: unknown) {
	const axiosError = isAxiosError<IApiErrorResponse>(error) ? error : undefined
	const response = axiosError?.response
	const requestMethod = axiosError?.config?.method

	if (
		!IS_SERVER &&
		!isCancel(error) &&
		requestMethod?.toLowerCase() !== 'get' &&
		response?.status !== 401 &&
		response?.status !== 422
	) {
		const message =
			response && response.status < 500 ? response.data?.message : undefined

		toast.error(
			Array.isArray(message)
				? message.join('\n')
				: message || 'Something went wrong. Please try again.'
		)
	}

	return Promise.reject(error)
}
