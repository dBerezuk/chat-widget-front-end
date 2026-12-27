import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceMemberService } from '@/services'
import type { TWorkspaceParams } from '@/types'

export function useLeaveWorkspace() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const queryClient = useQueryClient()
	const router = useRouter()

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.leave(workspaceId),
		mutationFn: () => workspaceMemberService.leave(workspaceId)
	})

	const onLeave = (onClose: () => void) =>
		mutation.mutate(undefined, {
			onSuccess: () => {
				onClose()

				queryClient.removeQueries({
					queryKey: QUERY_KEYS.workspace.scope(workspaceId)
				})

				router.replace(PAGES.lk)

				queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workspace.all })

				toast.success('You left the workspace')
			}
		})

	return { isPending: mutation.isPending, onLeave }
}
