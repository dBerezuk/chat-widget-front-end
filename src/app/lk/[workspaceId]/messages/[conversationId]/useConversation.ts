import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { conversationService } from '@/services/conversation.service'

export function useConversation(workspaceId: string, conversationId: string) {
	return useQuery({
		queryKey: QUERY_KEYS.chat.conversation(workspaceId, conversationId),
		queryFn: () => conversationService.getById(workspaceId, conversationId)
	})
}
