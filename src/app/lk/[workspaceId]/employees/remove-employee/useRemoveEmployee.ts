import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceInvitationService, workspaceMemberService } from '@/services'
import type { IUser } from '@/types'
import { concatStrings } from '@/utils'

import type { TEmployeeRow } from '../employees.types'

export function useRemoveEmployee(employee: TEmployeeRow) {
	const queryClient = useQueryClient()
	const router = useRouter()

	const { workspaceId, id } = employee
	const isInvitation = 'email' in employee

	const name =
		'user' in employee
			? concatStrings(employee.user.firstName, employee.user.lastName)
			: employee.email

	const mutation = useMutation({
		mutationKey: isInvitation
			? QUERY_KEYS.workspace.removeInvitation(workspaceId)
			: QUERY_KEYS.workspace.removeMember(workspaceId),
		mutationFn: () =>
			isInvitation
				? workspaceInvitationService.remove(workspaceId, id)
				: workspaceMemberService.remove(workspaceId, id),
		onSuccess: async () => {
			toast.success(isInvitation ? 'Invitation deleted' : 'Employee removed')

			const user = queryClient.getQueryData<IUser>(QUERY_KEYS.user.me)

			if ('user' in employee && employee.userId === user?.id) {
				router.replace(PAGES.lk)

				await queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.all
				})

				return
			}

			await queryClient.invalidateQueries({
				queryKey: isInvitation
					? QUERY_KEYS.workspace.invitations(workspaceId)
					: QUERY_KEYS.workspace.members(workspaceId)
			})
		}
	})

	const onRemove = (onRemoved: () => void) =>
		mutation.mutate(undefined, { onSuccess: onRemoved })

	return {
		isInvitation,
		name,
		isPending: mutation.isPending,
		onRemove
	}
}
