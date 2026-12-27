import { isAxiosError } from 'axios'

import type { TStatusBannerVariant } from './status-banner.types'

export function getVariant(error: unknown): TStatusBannerVariant {
	const status = isAxiosError(error) ? error.response?.status : undefined

	switch (status) {
		case 403:
			return 'forbidden'
		case 404:
			return 'not-found'
		default:
			return 'error'
	}
}
