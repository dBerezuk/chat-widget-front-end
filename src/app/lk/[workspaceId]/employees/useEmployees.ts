import { useInfiniteQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { PAGINATION_TAKE } from '@/constants'
import { useProfile, useWorkspaces } from '@/hooks'
import { workspaceInvitationService, workspaceMemberService } from '@/services'
import type { TWorkspaceParams } from '@/types'
import { getNextPageParam } from '@/utils'

import type { TEmployeeRow, TEmployeesView } from './employees.types'

export function useEmployees(view: TEmployeesView) {
	const { workspaceId } = useParams<TWorkspaceParams>()
	const { user, isPending: isProfileLoading } = useProfile()
	const { workspaces, isPending: isWorkspacesLoading } = useWorkspaces()
	const isMembers = view === 'members'

	const workspace = workspaces.find(item => item.id === workspaceId)
	const ownerId = user && workspace?.userId === user.id ? user.id : undefined

	const query = useInfiniteQuery({
		queryKey: isMembers
			? QUERY_KEYS.workspace.members(workspaceId)
			: QUERY_KEYS.workspace.invitations(workspaceId),
		queryFn: ({ pageParam }): Promise<TEmployeeRow[]> => {
			const params = { skip: pageParam, take: PAGINATION_TAKE }

			return isMembers
				? workspaceMemberService.getAll(workspaceId, params)
				: workspaceInvitationService.getAll(workspaceId, params)
		},
		initialPageParam: 0,
		getNextPageParam
	})

	const rows = [
		...new Map(query.data?.pages.flat().map(row => [row.id, row])).values()
	]

	return {
		rows,
		isMembers,
		ownerId,
		error: query.isLoadingError ? query.error : null,
		isLoading:
			query.isPending ||
			(isMembers && (isProfileLoading || isWorkspacesLoading)),
		hasMore: query.hasNextPage,
		isFetching: query.isFetching,
		isLoadingMore: query.isFetchingNextPage,
		isLoadingMoreError: query.isFetchNextPageError,
		onLoadMore: () => {
			void query.fetchNextPage({ cancelRefetch: false })
		}
	}
}
