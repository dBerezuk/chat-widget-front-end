import { TOKEN_REGEX } from '@/constants/regex.constants'

export const getValidToken = (value: unknown) =>
	typeof value === 'string' && TOKEN_REGEX.test(value) ? value : undefined
