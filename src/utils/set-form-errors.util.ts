import { isAxiosError } from 'axios'
import type { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form'

import type { IApiErrorResponse } from '@/types'

export function setFormErrors<T extends FieldValues>(
	error: unknown,
	setError: UseFormSetError<T>
) {
	const response = isAxiosError<IApiErrorResponse>(error)
		? error.response
		: undefined
	const fields = response?.data?.fields

	if (response?.status !== 422 || !fields?.length) {
		return
	}

	for (const field of fields) {
		setError(field.property as FieldPath<T>, {
			type: 'server',
			message: field.errors[0]
		})
	}
}
