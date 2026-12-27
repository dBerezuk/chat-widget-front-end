import type { InfiniteData, QueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import type { IConversation, IMessage } from '@/types/conversation.types'
import type { IMessagesReadEvent, TRealtimeScope } from '@/types/realtime.types'

import {
	insertChatMessage,
	markChatHistoryRead,
	markConversationRead,
	updateMessageCache
} from './chat-cache.util'

export function getChatEvents(
	client: QueryClient,
	{ workspaceId, publicKey, visitorToken }: TRealtimeScope
) {
	const scope = workspaceId
		? QUERY_KEYS.chat.workspace(workspaceId)
		: QUERY_KEYS.chat.visitor(publicKey!, visitorToken)

	const getMessageKey = (id: string) =>
		workspaceId
			? QUERY_KEYS.chat.messages(workspaceId, id)
			: QUERY_KEYS.chat.visitorMessages(publicKey!, visitorToken, id)

	const onSync = () => {
		void client.invalidateQueries({ queryKey: scope })
	}

	const onConversation = (conversation: IConversation) => {
		if (workspaceId) {
			if (conversation.workspaceId !== workspaceId) return

			void client.invalidateQueries({
				queryKey: QUERY_KEYS.chat.conversationLists(workspaceId)
			})
			void client.invalidateQueries({
				queryKey: QUERY_KEYS.chat.conversation(workspaceId, conversation.id)
			})
		} else {
			client.setQueryData<IConversation[]>(scope, current => {
				const latest = current?.[0]

				if (latest && latest.updatedAt > conversation.updatedAt) return current

				return [conversation]
			})
		}
	}

	const onMessage = (message: IMessage) => {
		void updateMessageCache(
			client,
			getMessageKey(message.conversationId),
			data => insertChatMessage(data, message)
		)
	}

	const onRead = (event: IMessagesReadEvent) => {
		if (workspaceId && event.workspaceId !== workspaceId) return

		void updateMessageCache(client, getMessageKey(event.conversationId), data =>
			markChatHistoryRead(data, event)
		)

		if (workspaceId) {
			client.setQueriesData<InfiniteData<IConversation[]>>(
				{ queryKey: QUERY_KEYS.chat.conversationLists(workspaceId) },
				data =>
					data && {
						...data,
						pages: data.pages.map(page =>
							page.map(item => markConversationRead(item, event))
						)
					}
			)
		} else {
			client.setQueryData<IConversation[]>(scope, data =>
				data?.map(item => markConversationRead(item, event))
			)
		}
	}

	return { onSync, onConversation, onMessage, onRead }
}
