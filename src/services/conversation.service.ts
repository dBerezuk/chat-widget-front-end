import { apiWithAuth } from '@/api'
import type { IPagination } from '@/types'
import type {
	EConversationStatus,
	IConversation,
	IMessage
} from '@/types/conversation.types'

class ConversationService {
	private path(workspaceId: string, conversationId?: string) {
		const path = `/workspace/${workspaceId}/conversations`

		return conversationId ? `${path}/${conversationId}` : path
	}

	async getAll(
		workspaceId: string,
		params: IPagination & { status?: EConversationStatus; search?: string }
	) {
		const { data } = await apiWithAuth.get<IConversation[]>(
			this.path(workspaceId),
			{ params }
		)

		return data
	}

	async getById(workspaceId: string, conversationId: string) {
		const { data } = await apiWithAuth.get<IConversation>(
			this.path(workspaceId, conversationId)
		)

		return data
	}

	async getMessages(
		workspaceId: string,
		conversationId: string,
		params: IPagination
	) {
		const { data } = await apiWithAuth.get<IMessage[]>(
			`${this.path(workspaceId, conversationId)}/messages`,
			{ params }
		)

		return data
	}

	async send(workspaceId: string, conversationId: string, text: string) {
		const { data } = await apiWithAuth.post<IMessage>(
			`${this.path(workspaceId, conversationId)}/messages`,
			{ text }
		)

		return data
	}

	async read(workspaceId: string, conversationId: string, messageId: string) {
		await apiWithAuth.patch(
			`${this.path(workspaceId, conversationId)}/messages/read`,
			{ messageId }
		)
	}

	async close(workspaceId: string, conversationId: string) {
		const { data } = await apiWithAuth.patch<IConversation>(
			`${this.path(workspaceId, conversationId)}/close`
		)

		return data
	}
}

export const conversationService = new ConversationService()
