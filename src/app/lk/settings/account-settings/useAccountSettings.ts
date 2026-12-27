import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { useProfile } from '@/hooks'
import { cookieService, userService } from '@/services'
import { setFormErrors } from '@/utils'

import {
	accountSettingsSchema,
	type TAccountSettingsForm
} from './account-settings.schema'

export function useAccountSettings() {
	const { user, isPending: isLoading } = useProfile()
	const queryClient = useQueryClient()
	const router = useRouter()

	const form = useForm<TAccountSettingsForm>({
		resolver: zodResolver(accountSettingsSchema),
		values: {
			firstName: user?.firstName ?? '',
			lastName: user?.lastName ?? '',
			email: user?.email ?? '',
			password: ''
		},
		mode: 'onChange'
	})

	const { errors, isDirty } = form.formState

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.user.update,
		mutationFn: (values: TAccountSettingsForm) =>
			userService.update({
				...values,
				password: values.password || undefined
			}),
		onSuccess: async (updatedUser, values) => {
			if (values.password) {
				cookieService.remove('accessToken')

				queryClient.clear()

				router.replace(PAGES.login)

				toast.success('Password updated. Please sign in again.')

				return
			}

			await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.user.me })

			toast.success('Account updated')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	const onSubmit = form.handleSubmit(values => mutation.mutate(values))

	return {
		user,
		register: form.register,
		errors,
		isDirty,
		isLoading,
		isPending: mutation.isPending,
		onSubmit
	}
}
