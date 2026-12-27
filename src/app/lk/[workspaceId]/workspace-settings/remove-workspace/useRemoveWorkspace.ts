import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { workspaceService } from '@/services'
import type { TWorkspaceParams } from '@/types'

export function useRemoveWorkspace() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const queryClient = useQueryClient()
	const router = useRouter()

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.remove(workspaceId),
		mutationFn: () => workspaceService.remove(workspaceId),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.workspace.all
			})

			toast.success('Workspace deleted')
		}
	})

	const onRemove = (onClose: () => void) =>
		mutation.mutate(undefined, {
			onSuccess: () => {
				onClose()

				router.replace(PAGES.lk)
			}
		})

	return { isPending: mutation.isPending, onRemove }
}
