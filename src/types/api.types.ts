import type { InternalAxiosRequestConfig } from 'axios'

export interface IApiBaseEntity {
	id: string
	createdAt: string
	updatedAt: string
}

export interface IAuthRequestConfig extends InternalAxiosRequestConfig {
	isRetry?: boolean
}

export interface IApiErrorResponse {
	statusCode: number
	message: string | string[]
	error?: string
	fields?: IValidationFieldError[]
}

export interface IValidationFieldError {
	property: string
	errors: string[]
}

export interface IPagination {
	skip?: number
	take?: number
}
