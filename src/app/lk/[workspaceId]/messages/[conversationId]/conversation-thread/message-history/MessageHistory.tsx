import { PaginationLoader } from '@/components/ui'
import { useInfiniteScroll, useScrollAnchor } from '@/hooks'
import type { useChatHistory } from '@/hooks/chat'

import { groupMessages } from './group-messages.util'
import { MessageGroup } from './MessageGroup'

interface IMessageHistoryProps {
	history: Pick<
		ReturnType<typeof useChatHistory>,
		| 'messages'
		| 'isError'
		| 'hasNextPage'
		| 'isFetchingNextPage'
		| 'fetchNextPage'
	>
}

export function MessageHistory({ history }: IMessageHistoryProps) {
	const {
		messages,
		isError,
		hasNextPage: hasMore,
		isFetchingNextPage: isLoadingMore,
		fetchNextPage
	} = history
	const { ref, onScroll } = useScrollAnchor({
		firstItemId: messages[0]?.id,
		lastItemId: messages.at(-1)?.id
	})

	const loadMoreRef = useInfiniteScroll({
		rootRef: ref,
		isEnabled: hasMore && !isLoadingMore && !isError,
		onLoadMore: () => {
			void fetchNextPage({ cancelRefetch: false })
		}
	})

	const groups = groupMessages(messages)

	return (
		<div
			ref={ref}
			onScroll={onScroll}
			className='min-h-0 flex-1 overflow-y-auto rounded-xl bg-background/45 p-3 sm:p-5 [scrollbar-gutter:stable] [overflow-anchor:none]'
		>
			<div className='flex min-h-full flex-col'>
				{hasMore && (
					<PaginationLoader ref={loadMoreRef} isLoading={isLoadingMore} />
				)}
				<ul className='mt-auto space-y-4' aria-label='Chat history'>
					{groups.map(group => (
						<MessageGroup key={group.messages[0].id} {...group} />
					))}
				</ul>
				{isError && (
					<p className='py-8 text-center text-sm text-text-muted'>
						Unable to load messages.
					</p>
				)}
			</div>
		</div>
	)
}
