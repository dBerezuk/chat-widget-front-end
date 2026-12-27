import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'

import { QUERY_KEYS } from '@/config/query-keys.config'
import {
	workspaceMemberService,
	workspaceMemberSettingsService
} from '@/services'
import type {
	TUpdateWorkspaceMemberSettingsRequest,
	TWorkspaceParams
} from '@/types'

export function useMyMemberSettings(successMessage: string) {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const queryClient = useQueryClient()

	const queryKey = QUERY_KEYS.workspace.memberMe(workspaceId)

	const {
		data: member,
		isPending: isLoading,
		error
	} = useQuery({
		queryKey,
		queryFn: () => workspaceMemberService.getMe(workspaceId)
	})

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.updateMemberSettings(workspaceId),
		mutationFn: (values: TUpdateWorkspaceMemberSettingsRequest) =>
			workspaceMemberSettingsService.updateMe(workspaceId, values),
		onSuccess: async () => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey }),
				queryClient.invalidateQueries({
					queryKey: QUERY_KEYS.workspace.members(workspaceId)
				})
			])

			toast.success(successMessage)
		}
	})

	return { settings: member?.settings, isLoading, error, mutation }
}
