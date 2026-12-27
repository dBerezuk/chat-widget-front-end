import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceMemberService } from '@/services'
import type { IWorkspaceMemberWithUser } from '@/types'

export function useEmployeeRole(member: IWorkspaceMemberWithUser) {
	const queryClient = useQueryClient()

	const { workspaceId, id } = member

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.updateMemberRole(workspaceId),
		mutationFn: (role: IWorkspaceMemberWithUser['role']) =>
			workspaceMemberService.updateRole(workspaceId, id, { role }),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.workspace.members(workspaceId)
			})

			toast.success('Employee role updated')
		}
	})

	const onChangeRole = (role: IWorkspaceMemberWithUser['role']) => {
		if (role !== member.role) mutation.mutate(role)
	}

	return { onChangeRole, isPending: mutation.isPending }
}
