import type { ComponentProps } from 'react'

export type TStatusBannerVariant =
	'forbidden' | 'not-found' | 'error' | 'under-development'

export interface IStatusBannerProps extends ComponentProps<'section'> {
	variant?: TStatusBannerVariant
	error?: unknown
	title?: string
	description?: string
}
