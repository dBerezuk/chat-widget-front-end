import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceService } from '@/services'
import type { TWorkspaceParams } from '@/types'
import { setFormErrors } from '@/utils'

import {
	type TWorkspaceSettingsForm,
	workspaceSettingsSchema
} from './workspace-settings.schema'

export function useWorkspaceSettings() {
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

	const form = useForm<TWorkspaceSettingsForm>({
		resolver: zodResolver(workspaceSettingsSchema),
		values: {
			title: workspace?.title ?? '',
			description: workspace?.description ?? ''
		},
		mode: 'onChange'
	})

	const { errors, isDirty } = form.formState

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.update(workspaceId),
		mutationFn: (values: TWorkspaceSettingsForm) =>
			workspaceService.update(workspaceId, {
				...values,
				description: values.description || null
			}),
		onSuccess: async updatedWorkspace => {
			form.reset({
				title: updatedWorkspace.title,
				description: updatedWorkspace.description ?? ''
			})

			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.byId(workspaceId)
				}),
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.all
				})
			])

			toast.success('Workspace updated')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	const onSubmit = form.handleSubmit(values => mutation.mutate(values))

	return {
		workspace,
		register: form.register,
		errors,
		isDirty,
		isLoading,
		error,
		isPending: mutation.isPending,
		onSubmit
	}
}
