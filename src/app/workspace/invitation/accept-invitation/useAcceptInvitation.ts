import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceInvitationService } from '@/services'
import { EWorkspaceMemberRole } from '@/types'

export function useAcceptInvitation(token: string) {
	const router = useRouter()
	const queryClient = useQueryClient()

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.acceptInvitation,
		mutationFn: () => workspaceInvitationService.accept({ token }),
		onSuccess: async member => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workspace.all }),
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.scope(member.workspaceId)
				})
			])

			router.replace(
				member.role === EWorkspaceMemberRole.AGENT
					? PAGES.workspaceMessages(member.workspaceId)
					: PAGES.workspace(member.workspaceId)
			)
		}
	})

	return {
		onAccept: () => mutation.mutate(),
		isPending: mutation.isPending || mutation.isSuccess
	}
}
