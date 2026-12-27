import { useMutation, useQueryClient } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { useChatHistory, useReadChatMessages } from '@/hooks/chat'
import { conversationService } from '@/services/conversation.service'
import { EMessageSenderType } from '@/types/conversation.types'
import { insertChatMessage, updateMessageCache } from '@/utils/chat'

export function useConversationThread(
	workspaceId: string,
	id: string,
	isReadEnabled: boolean
) {
	const queryClient = useQueryClient()
	const messageKey = QUERY_KEYS.chat.messages(workspaceId, id)

	const history = useChatHistory(
		messageKey,
		(skip, take) =>
			conversationService.getMessages(workspaceId, id, { skip, take }),
		true
	)

	const onInvalidate = () =>
		Promise.all([
			queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.chat.conversationLists(workspaceId)
			}),
			queryClient.invalidateQueries({
				queryKey: QUERY_KEYS.chat.conversation(workspaceId, id)
			})
		])

	const send = useMutation({
		mutationFn: (text: string) =>
			conversationService.send(workspaceId, id, text),
		onSuccess: async message => {
			await updateMessageCache(queryClient, messageKey, data =>
				insertChatMessage(data, message)
			)

			await onInvalidate()
		}
	})

	const close = useMutation({
		mutationFn: () => conversationService.close(workspaceId, id),
		onSuccess: onInvalidate
	})

	useReadChatMessages(
		history.messages,
		EMessageSenderType.VISITOR,
		isReadEnabled,
		messageId => conversationService.read(workspaceId, id, messageId)
	)

	return { history, send, close }
}
