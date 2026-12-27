import {
	useInfiniteQuery,
	useMutation,
	useQuery,
	useQueryClient
} from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { PAGINATION_TAKE } from '@/constants'
import { useProfile } from '@/hooks'
import { workspaceMemberService, workspaceService } from '@/services'
import type { TWorkspaceParams } from '@/types'
import { concatStrings, getNextPageParam } from '@/utils'

export function useWorkspaceOwnership() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const { user, isPending: isProfileLoading } = useProfile()

	const queryClient = useQueryClient()
	const router = useRouter()

	const [selectedUserId, setSelectedUserId] = useState('')

	const workspaceQuery = useQuery({
		queryKey: QUERY_KEYS.workspace.byId(workspaceId),
		queryFn: () => workspaceService.getById(workspaceId)
	})

	const workspace = workspaceQuery.data
	const isOwner = !!user && workspace?.userId === user.id

	const membersQuery = useInfiniteQuery({
		queryKey: QUERY_KEYS.workspace.members(workspaceId),
		queryFn: ({ pageParam }) =>
			workspaceMemberService.getAll(workspaceId, {
				skip: pageParam,
				take: PAGINATION_TAKE
			}),
		initialPageParam: 0,
		getNextPageParam,
		enabled: isOwner
	})

	const members =
		membersQuery.data?.pages
			.flat()
			.filter(member => member.userId !== workspace?.userId) ?? []
	const selectedMember = members.find(
		member => member.userId === selectedUserId
	)
	const options = members.map(member => ({
		value: member.userId,
		label: `${concatStrings(member.user.firstName, member.user.lastName)} (${member.user.email})`
	}))

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.workspace.transferOwnership(workspaceId),
		mutationFn: (userId: string) =>
			workspaceService.transferOwnership(workspaceId, { userId })
	})

	const onTransfer = (onClose: () => void) => {
		if (!selectedMember || mutation.isPending) return

		mutation.mutate(selectedMember.userId, {
			onSuccess: updatedWorkspace => {
				onClose()

				queryClient.setQueryData(
					QUERY_KEYS.workspace.byId(workspaceId),
					updatedWorkspace
				)
				queryClient.removeQueries({
					queryKey: QUERY_KEYS.workspace.members(workspaceId)
				})
				queryClient.invalidateQueries({ queryKey: QUERY_KEYS.workspace.all })

				router.replace(PAGES.workspaceMessages(workspaceId))
				toast.success('Workspace ownership transferred')
			}
		})
	}

	return {
		user,
		isOwner,
		isReady: !!workspace && !!user && (!isOwner || !!membersQuery.data),
		error:
			workspaceQuery.error ??
			(isOwner && membersQuery.isLoadingError ? membersQuery.error : null),
		isLoading:
			workspaceQuery.isPending ||
			isProfileLoading ||
			(isOwner && membersQuery.isPending),
		isPending: mutation.isPending,
		selectedUserId,
		selectedMember,
		options,
		hasMore: membersQuery.hasNextPage && !membersQuery.isFetchNextPageError,
		isLoadingMore: membersQuery.isFetching,
		onLoadMore: () => {
			void membersQuery.fetchNextPage({ cancelRefetch: false })
		},
		onSelectOwner: setSelectedUserId,
		onTransfer
	}
}
