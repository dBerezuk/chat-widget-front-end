import { useInfiniteQuery } from '@tanstack/react-query'
import type { QueryKey } from '@tanstack/react-query'

import { PAGINATION_TAKE } from '@/constants'
import type { IMessage } from '@/types/conversation.types'
import { getNextPageParam } from '@/utils'

export function useChatHistory(
	queryKey: QueryKey,
	getMessages: (skip: number, take: number) => Promise<IMessage[]>,
	isEnabled: boolean
) {
	const query = useInfiniteQuery({
		queryKey,
		queryFn: ({ pageParam }) => getMessages(pageParam, PAGINATION_TAKE),
		initialPageParam: 0,
		getNextPageParam,
		enabled: isEnabled
	})

	const messages = [
		...new Map(
			query.data?.pages.flat().map(message => [message.id, message])
		).values()
	].reverse()

	return { ...query, messages }
}
