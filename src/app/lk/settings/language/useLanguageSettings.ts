import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { useProfile } from '@/hooks'
import { userSettingsService } from '@/services'
import { EChatLanguage } from '@/types'
import { setFormErrors } from '@/utils'

import { languageSchema, type TLanguageForm } from './language.schema'

export function useLanguageSettings() {
	const { user, isPending: isLoading } = useProfile()

	const queryClient = useQueryClient()

	const form = useForm<TLanguageForm>({
		resolver: zodResolver(languageSchema),
		values: { chatLanguage: user?.settings.chatLanguage ?? EChatLanguage.EN }
	})

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.user.updateSettings,
		mutationFn: (values: TLanguageForm) => userSettingsService.update(values),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.user.me })

			toast.success('Chat language updated')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	const onSubmit = form.handleSubmit(values => mutation.mutate(values))

	return {
		user,
		register: form.register,
		errors: form.formState.errors,
		isDirty: form.formState.isDirty,
		isLoading,
		isPending: mutation.isPending,
		onSubmit
	}
}
