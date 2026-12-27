import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceSchema } from '@/schemas'
import { workspaceService } from '@/services'
import type { TCreateWorkspaceRequest } from '@/types'
import { setFormErrors } from '@/utils'

export function useCreateWorkspace(onCreated: () => void) {
	const queryClient = useQueryClient()
	const router = useRouter()

	const form = useForm<Pick<TCreateWorkspaceRequest, 'title'>>({
		resolver: zodResolver(workspaceSchema),
		defaultValues: { title: '' },
		mode: 'onChange'
	})

	const { errors } = form.formState

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.create,
		mutationFn: (values: TCreateWorkspaceRequest) =>
			workspaceService.create(values),
		onSuccess: async workspace => {
			await queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.workspace.all
			})

			form.reset()

			toast.success('Workspace created')

			onCreated()

			router.push(PAGES.workspace(workspace.id))
		},
		onError: error => {
			setFormErrors(error, form.setError)
		}
	})

	const onSubmit = form.handleSubmit(values => mutation.mutate(values))

	return {
		register: form.register,
		errors,
		isPending: mutation.isPending,
		onSubmit
	}
}
