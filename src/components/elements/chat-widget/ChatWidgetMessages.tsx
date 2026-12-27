import { PaginationLoader, Skeleton } from '@/components/ui'
import { useInfiniteScroll, useScrollAnchor } from '@/hooks'
import type { TWidgetSettings } from '@/schemas'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'
import type { IWidgetChat } from './chat-widget.types'
import { ChatWidgetMessageItem } from './ChatWidgetMessageItem'
import { ChatWidgetWelcome } from './ChatWidgetWelcome'

interface IChatWidgetMessagesProps {
	settings: TWidgetSettings
	isOpen: boolean
	isPreview: boolean
	chat?: IWidgetChat
}

export function ChatWidgetMessages({
	settings,
	isOpen,
	isPreview,
	chat
}: IChatWidgetMessagesProps) {
	const { ref, onScroll } = useScrollAnchor({
		firstItemId: chat?.messages[0]?.id,
		lastItemId: chat?.messages.at(-1)?.id
	})

	const loadMoreRef = useInfiniteScroll({
		rootRef: ref,
		isEnabled:
			isOpen &&
			!isPreview &&
			!!chat?.hasMore &&
			!chat.isLoading &&
			!chat.isLoadingMore &&
			!chat.isError,
		onLoadMore: () => chat?.onLoadMore()
	})

	const hasConversation =
		!isPreview &&
		chat &&
		(chat.isLoading || chat.messages.length > 0 || chat.isError)

	return (
		<div
			ref={ref}
			onScroll={onScroll}
			className={cn(
				WIDGET_CSS_CLASSES.body,
				'min-h-0 overflow-y-auto overflow-x-hidden px-5 pt-6 pb-5 [scrollbar-gutter:stable] [overflow-anchor:none] [overflow-wrap:anywhere]'
			)}
		>
			{!hasConversation || !chat ? (
				<ChatWidgetWelcome settings={settings} />
			) : chat.isLoading ? (
				<div className='space-y-4'>
					<Skeleton className='h-12 w-3/4 rounded-2xl' />
					<Skeleton className='ml-auto h-12 w-2/3 rounded-2xl' />
				</div>
			) : (
				<div className='space-y-4'>
					{chat.hasMore && (
						<PaginationLoader
							ref={loadMoreRef}
							isLoading={chat.isLoadingMore}
							className='text-(--widget-muted)'
						/>
					)}
					<ul className='space-y-4' aria-label='Messages'>
						{chat.messages.map(message => (
							<ChatWidgetMessageItem key={message.id} message={message} />
						))}
					</ul>
					{chat.isClosed && (
						<p className='text-center text-xs leading-5 text-(--widget-muted)'>
							This conversation is closed. Send a message to start a new one.
						</p>
					)}
					{chat.isError && (
						<p
							role='status'
							className='text-center text-xs text-(--widget-muted)'
						>
							Unable to load the conversation.
						</p>
					)}
				</div>
			)}
		</div>
	)
}
