import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { visitorChatService } from '@/services/visitor-chat.service'
import type { IConversation } from '@/types/conversation.types'
import { insertChatMessage, updateMessageCache } from '@/utils/chat'

import { saveVisitorToken } from '../visitor-session.util'

export function useSendVisitorMessage(
	publicKey: string,
	validToken: string | undefined,
	onTokenChange: (token: string) => void
) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (text: string) =>
			visitorChatService.send(publicKey, validToken, text),
		onSuccess: async ({ token: newToken, conversation: updated }) => {
			const nextToken = newToken ?? validToken

			if (newToken) {
				saveVisitorToken(publicKey, newToken)
				onTokenChange(newToken)
			}

			queryClient.setQueryData<IConversation[]>(
				QUERY_KEYS.chat.visitor(publicKey, nextToken),
				current =>
					current?.[0] && current[0].updatedAt > updated.updatedAt
						? current
						: [updated]
			)

			const message = updated.messages[0]

			if (message) {
				await updateMessageCache(
					queryClient,
					QUERY_KEYS.chat.visitorMessages(publicKey, nextToken, updated.id),
					data => insertChatMessage(data, message)
				)
			}
		}
	})
}
