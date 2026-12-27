import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceInvitationService } from '@/services'
import {
	EWorkspaceMemberRole,
	type TSendWorkspaceInvitationRequest,
	type TWorkspaceParams
} from '@/types'
import { setFormErrors } from '@/utils'

import { inviteEmployeeSchema } from './invite-employee.schema'

export function useInviteEmployee(onInvited: () => void) {
	const { workspaceId } = useParams<TWorkspaceParams>()
	const queryClient = useQueryClient()

	const form = useForm<Pick<TSendWorkspaceInvitationRequest, 'email'>>({
		resolver: zodResolver(inviteEmployeeSchema),
		defaultValues: { email: '' },
		mode: 'onChange'
	})

	const { errors } = form.formState

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.invite(workspaceId),
		mutationFn: (values: Pick<TSendWorkspaceInvitationRequest, 'email'>) =>
			workspaceInvitationService.send(workspaceId, {
				...values,
				role: EWorkspaceMemberRole.AGENT
			}),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.workspace.invitations(workspaceId)
			})

			form.reset()

			toast.success('Invitation sent')
		},
		onError: error => setFormErrors(error, form.setError)
	})

	const onSubmit = form.handleSubmit(values =>
		mutation.mutate(values, { onSuccess: onInvited })
	)

	return {
		register: form.register,
		errors,
		isPending: mutation.isPending,
		onSubmit
	}
}
