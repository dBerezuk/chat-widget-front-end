'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { authService } from '@/services'
import type { TAuthMode, TResetPasswordRequest } from '@/types'
import { setFormErrors } from '@/utils'

import { getAuthSchema, type TAuthFormValues, tokenSchema } from './auth.schema'

export function useAuth(
	mode: TAuthMode,
	token?: TResetPasswordRequest['token'],
	invitationToken?: string
) {
	const router = useRouter()
	const queryClient = useQueryClient()

	const form = useForm<TAuthFormValues>({
		resolver: zodResolver(getAuthSchema(mode)),
		mode: 'onChange',
		defaultValues: {
			firstName: '',
			lastName: '',
			email: '',
			password: '',
			confirmPassword: '',
			token: token ?? ''
		}
	})

	const { errors } = form.formState

	const tokenError =
		mode === 'reset-password'
			? errors.token?.message ||
				tokenSchema.safeParse(token ?? '').error?.issues[0]?.message
			: undefined

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.auth(mode),
		mutationFn: async (values: TAuthFormValues) => {
			const { firstName, lastName, email, password, token: resetToken } = values

			switch (mode) {
				case 'register':
					return authService.register({ firstName, lastName, email, password })

				case 'login':
					return authService.login({ email, password })

				case 'forgot-password':
					return authService.forgotPassword({ email })

				case 'reset-password':
					return authService.resetPassword({ token: resetToken, password })
			}
		},
		onSuccess: result => {
			if (result) {
				queryClient.setQueryData(QUERY_KEYS.user.me, result.user)

				router.replace(
					invitationToken
						? PAGES.workspaceInvitation(invitationToken)
						: PAGES.lk
				)
			}
		},
		onError: error => {
			if (
				mode === 'login' &&
				isAxiosError(error) &&
				error.response?.status === 401
			) {
				form.setError('root', { message: 'Invalid email or password' })
			}
			setFormErrors(error, form.setError)
		}
	})

	const isComplete =
		mutation.isSuccess &&
		(mode === 'forgot-password' || mode === 'reset-password')

	const onSubmit = form.handleSubmit(values => {
		mutation.mutate(values)
	})

	return { form, errors, tokenError, isComplete, mutation, onSubmit }
}
