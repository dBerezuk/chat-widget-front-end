'use client'

import { useParams, useSelectedLayoutSegment } from 'next/navigation'
import { use, useRef } from 'react'
import { browser } from 'react-dom'

import {
	ConversationItem,
	ConversationListSkeleton
} from '@/components/elements/conversation'
import { PaginationLoader, Tabs } from '@/components/ui'
import { useInfiniteScroll } from '@/hooks'
import type { TWorkspaceParams } from '@/types'

import { CONVERSATION_FILTERS } from './conversation-list.data'
import type { TConversationFilter } from './conversation-list.types'
import { ConversationListHeader } from './ConversationListHeader'
import { useConversations } from './useConversations'

export function ConversationList() {
	use(browser())

	const { workspaceId } = useParams<TWorkspaceParams>()
	const selectedId = useSelectedLayoutSegment()

	const {
		conversations,
		filter,
		onFilterChange,
		search,
		onSearchChange,
		isLoading,
		isError,
		hasMore,
		isLoadingMore,
		onLoadMore
	} = useConversations(workspaceId)

	const rootRef = useRef<HTMLDivElement>(null)
	const loadMoreRef = useInfiniteScroll({
		rootRef,
		isEnabled: hasMore && !isLoading && !isLoadingMore && !isError,
		onLoadMore
	})

	return (
		<aside className='flex min-h-0 min-w-0 flex-col xl:border-r xl:border-border/70 xl:pr-5'>
			<ConversationListHeader search={search} onSearchChange={onSearchChange} />
			<Tabs<TConversationFilter>
				items={CONVERSATION_FILTERS}
				value={filter}
				onChange={onFilterChange}
				label='Conversation status'
				listClassName='shrink-0'
				panelClassName='mt-4 flex min-h-0 flex-1 flex-col'
			>
				<div ref={rootRef} className='min-h-0 flex-1 overflow-y-auto'>
					{isLoading ? (
						<ConversationListSkeleton />
					) : (
						<>
							<ul aria-label='Conversations' className='space-y-1'>
								{conversations.map(item => (
									<ConversationItem
										key={item.id}
										conversation={item}
										isSelected={selectedId === item.id}
									/>
								))}
							</ul>
							{!conversations.length && (
								<p className='px-5 py-10 text-center text-sm text-text-muted'>
									{isError
										? 'Unable to load conversations.'
										: 'No conversations found.'}
								</p>
							)}
							{hasMore && (
								<PaginationLoader ref={loadMoreRef} isLoading={isLoadingMore} />
							)}
						</>
					)}
				</div>
			</Tabs>
		</aside>
	)
}
