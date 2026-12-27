import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { setFormErrors } from '@/utils'

import {
	generalSettingsSchema,
	type TGeneralSettingsForm
} from '../general.schema'

import { useMyMemberSettings } from './useMyMemberSettings'

export function useMyGeneralSettings() {
	const { settings, isLoading, error, mutation } = useMyMemberSettings(
		'Personal settings updated'
	)

	const form = useForm<TGeneralSettingsForm>({
		resolver: zodResolver(generalSettingsSchema),
		values: { isAcceptingChats: settings?.isAcceptingChats ?? true }
	})

	const onSubmit = form.handleSubmit(values =>
		mutation.mutate(values, {
			onError: error => setFormErrors(error, form.setError)
		})
	)

	return {
		settings,
		register: form.register,
		errors: form.formState.errors,
		isDirty: form.formState.isDirty,
		isLoading,
		error,
		isPending: mutation.isPending,
		onSubmit
	}
}
