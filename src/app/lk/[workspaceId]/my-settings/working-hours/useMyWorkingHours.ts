import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type TWorkingHoursForm, workingHoursSchema } from '@/schemas'
import { setFormErrors } from '@/utils'

import { useMyMemberSettings } from '../hooks'

export function useMyWorkingHours() {
	const { settings, isLoading, error, mutation } = useMyMemberSettings(
		'Working hours updated'
	)

	const form = useForm<TWorkingHoursForm>({
		resolver: zodResolver(workingHoursSchema),
		values: {
			startTime: settings?.startTime ?? '09:00',
			endTime: settings?.endTime ?? '17:00',
			daysOff: settings?.daysOff ?? []
		}
	})

	const onSubmit = form.handleSubmit(values =>
		mutation.mutate(values, {
			onError: error => setFormErrors(error, form.setError)
		})
	)

	return {
		settings,
		control: form.control,
		errors: form.formState.errors,
		isDirty: form.formState.isDirty,
		isLoading,
		error,
		isPending: mutation.isPending,
		onSubmit
	}
}
