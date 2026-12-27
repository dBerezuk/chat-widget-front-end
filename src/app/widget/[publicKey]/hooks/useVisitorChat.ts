import { useQuery } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import { useState } from 'react'

import { QUERY_KEYS } from '@/config/query-keys.config'
import {
	useChatHistory,
	useChatRealtime,
	useReadChatMessages
} from '@/hooks/chat'
import { visitorChatService } from '@/services/visitor-chat.service'
import {
	EConversationStatus,
	EMessageSenderType
} from '@/types/conversation.types'

import { getVisitorToken } from '../visitor-session.util'

import { useSendVisitorMessage } from './useSendVisitorMessage'

export function useVisitorChat(publicKey: string, isOpen: boolean) {
	const [token, setToken] = useState<string>()
	const [isInitialized, setIsInitialized] = useState(false)

	const onInitialize = () => {
		if (isInitialized) return

		setToken(getVisitorToken(publicKey))
		setIsInitialized(true)
	}

	const conversations = useQuery({
		queryKey: QUERY_KEYS.chat.visitor(publicKey, token),
		queryFn: () =>
			visitorChatService.getAll(publicKey, token!).catch(error => {
				if (isAxiosError(error) && error.response?.status === 401) return null

				throw error
			}),
		enabled: isOpen && !!token
	})

	const validToken = conversations.data === null ? undefined : token

	useChatRealtime({ publicKey, visitorToken: validToken, isEnabled: isOpen })

	const conversation = conversations.data?.[0]
	const isClosed = conversation?.status === EConversationStatus.CLOSED
	const conversationId = conversation?.id ?? ''

	const history = useChatHistory(
		QUERY_KEYS.chat.visitorMessages(publicKey, validToken, conversationId),
		(skip, take) =>
			visitorChatService.getMessages(publicKey, validToken!, conversationId, {
				skip,
				take
			}),
		isOpen && !!validToken && !!conversationId
	)

	const send = useSendVisitorMessage(publicKey, validToken, setToken)

	useReadChatMessages(
		history.messages,
		EMessageSenderType.USER,
		isOpen && !!validToken && !!conversationId,
		id => visitorChatService.read(publicKey, validToken!, conversationId, id)
	)

	const isLoading =
		(!!token && conversations.isPending) ||
		(!!conversationId && history.isPending)

	return {
		onInitialize,
		chat: {
			onSendMessage: async (text: string) => {
				await send.mutateAsync(text)
			},
			messages: history.messages,
			typingConversation:
				isOpen && validToken && conversation && !isClosed
					? {
							workspaceId: conversation.workspaceId,
							conversationId: conversation.id
						}
					: undefined,
			isLoading,
			isSending: send.isPending,
			isError: conversations.isError || (!!conversationId && history.isError),
			isClosed,
			hasMore: history.hasNextPage,
			isLoadingMore: history.isFetchingNextPage,
			onLoadMore: () => {
				void history.fetchNextPage({ cancelRefetch: false })
			}
		}
	}
}
