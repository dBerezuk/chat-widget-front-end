import { HEX_COLOR_REGEX } from '@/constants'

export const isHexColor = (value: string) => HEX_COLOR_REGEX.test(value)

export const getValidHexColor = (value: string, fallback = '#0068d9') =>
	isHexColor(value) ? value : fallback
