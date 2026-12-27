import { useInfiniteQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { PAGINATION_TAKE } from '@/constants'
import { useDebounce } from '@/hooks'
import { useChatRealtime } from '@/hooks/chat'
import { conversationService } from '@/services/conversation.service'
import { getNextPageParam } from '@/utils'

import type { TConversationFilter } from './conversation-list.types'

export function useConversations(workspaceId: string) {
	useChatRealtime({ workspaceId })

	const [filter, setFilter] = useState<TConversationFilter>('all')
	const [search, setSearch] = useState('')

	const searchTerm = useDebounce(search.trim())
	const status = filter === 'all' ? undefined : filter

	const query = useInfiniteQuery({
		queryKey: QUERY_KEYS.chat.conversations(
			workspaceId,
			status,
			searchTerm || undefined
		),
		queryFn: ({ pageParam }) =>
			conversationService.getAll(workspaceId, {
				status,
				search: searchTerm || undefined,
				take: PAGINATION_TAKE,
				skip: pageParam
			}),
		initialPageParam: 0,
		getNextPageParam
	})

	const conversations = [
		...new Map(query.data?.pages.flat().map(item => [item.id, item])).values()
	]

	return {
		conversations,
		filter,
		onFilterChange: setFilter,
		search,
		onSearchChange: setSearch,
		isLoading: query.isPending || search.trim() !== searchTerm,
		isError: query.isError,
		hasMore: query.hasNextPage,
		isLoadingMore: query.isFetchingNextPage,
		onLoadMore: () => {
			void query.fetchNextPage({ cancelRefetch: false })
		}
	}
}
