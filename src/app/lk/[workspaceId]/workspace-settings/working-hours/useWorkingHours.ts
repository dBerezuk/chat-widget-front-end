import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { type TWorkingHoursForm, workingHoursSchema } from '@/schemas'
import { workspaceService, workspaceSettingsService } from '@/services'
import type { TWorkspaceParams } from '@/types'
import { setFormErrors } from '@/utils'

export function useWorkingHours() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const queryClient = useQueryClient()

	const {
		data: workspace,
		isPending: isLoading,
		error
	} = useQuery({
		queryKey: QUERY_KEYS.workspace.byId(workspaceId),
		queryFn: () => workspaceService.getById(workspaceId)
	})

	const form = useForm<TWorkingHoursForm>({
		resolver: zodResolver(workingHoursSchema),
		values: {
			startTime: workspace?.settings?.startTime ?? '09:00',
			endTime: workspace?.settings?.endTime ?? '17:00',
			daysOff: workspace?.settings?.daysOff ?? []
		}
	})

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.updateSettings(workspaceId),
		mutationFn: (values: TWorkingHoursForm) =>
			workspaceSettingsService.update(workspaceId, values),
		onSuccess: async () => {
			queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.workspace.byId(workspaceId)
			})

			toast.success('Working hours updated')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	const onSubmit = form.handleSubmit(values => mutation.mutate(values))

	return {
		workspace,
		control: form.control,
		errors: form.formState.errors,
		isDirty: form.formState.isDirty,
		isLoading,
		error,
		isPending: mutation.isPending,
		onSubmit
	}
}
