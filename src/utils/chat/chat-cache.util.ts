import type { InfiniteData, QueryClient, QueryKey } from '@tanstack/react-query'

import type { IConversation, IMessage } from '@/types/conversation.types'
import type { IMessagesReadEvent } from '@/types/realtime.types'

type TMessagePages = InfiniteData<IMessage[], number>

const compareMessages = (a: IMessage, b: IMessage) =>
	b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id)

export async function updateMessageCache(
	client: QueryClient,
	key: QueryKey,
	update: (data: TMessagePages) => TMessagePages
) {
	const state = client.getQueryState(key)

	if (!state) return

	if (state.fetchStatus === 'fetching') {
		await client.refetchQueries(
			{ queryKey: key, exact: true, type: 'active' },
			{ cancelRefetch: false }
		)
	}

	client.setQueryData<TMessagePages>(key, data => data && update(data))
}

export const insertChatMessage = (
	data: TMessagePages,
	message: IMessage
): TMessagePages => {
	if (data.pages.some(page => page.some(item => item.id === message.id)))
		return data

	const messages = [message, ...data.pages.flat()].sort(compareMessages)

	let offset = 0

	const pages = data.pages.map((page, index) => {
		const length = page.length + (index === 0 ? 1 : 0)

		const next = messages.slice(offset, offset + length)

		offset += length

		return next
	})

	return { ...data, pages }
}

export const markChatMessageRead = (
	message: IMessage,
	event: IMessagesReadEvent
) => {
	if (
		message.conversationId !== event.conversationId ||
		message.senderType !== event.senderType ||
		message.isRead
	)
		return message

	const before = message.createdAt < event.messageCreatedAt
	const sameTime =
		message.createdAt === event.messageCreatedAt &&
		message.id <= event.messageId

	return before || sameTime ? { ...message, isRead: true } : message
}

export const markChatHistoryRead = (
	data: TMessagePages,
	event: IMessagesReadEvent
): TMessagePages => ({
	...data,
	pages: data.pages.map(page =>
		page.map(message => markChatMessageRead(message, event))
	)
})

export const markConversationRead = (
	conversation: IConversation,
	event: IMessagesReadEvent
) =>
	conversation.id === event.conversationId
		? {
				...conversation,
				messages: conversation.messages.map(message =>
					markChatMessageRead(message, event)
				)
			}
		: conversation
