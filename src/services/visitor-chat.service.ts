import { api } from '@/api'
import type { IPagination } from '@/types'
import type {
	IConversation,
	IMessage,
	IVisitorConversationResponse
} from '@/types/conversation.types'

class VisitorChatService {
	private path(publicKey: string, conversationId?: string) {
		const path = `/workspace/widget/public/${publicKey}/conversations`

		return conversationId ? `${path}/${conversationId}/messages` : path
	}

	private config(token?: string) {
		return {
			withCredentials: false,
			headers: token ? { Authorization: `Bearer ${token}` } : undefined
		}
	}

	async getAll(publicKey: string, token: string) {
		const { data } = await api.get<IConversation[]>(this.path(publicKey), {
			...this.config(token),
			params: { take: 1 }
		})

		return data
	}

	async getMessages(
		publicKey: string,
		token: string,
		conversationId: string,
		params: IPagination
	) {
		const { data } = await api.get<IMessage[]>(
			this.path(publicKey, conversationId),
			{ ...this.config(token), params }
		)

		return data
	}

	async send(publicKey: string, token: string | undefined, text: string) {
		const { data } = await api.post<IVisitorConversationResponse>(
			this.path(publicKey),
			{ text },
			this.config(token)
		)

		return data
	}

	async read(
		publicKey: string,
		token: string,
		conversationId: string,
		messageId: string
	) {
		await api.patch(
			`${this.path(publicKey, conversationId)}/read`,
			{ messageId },
			this.config(token)
		)
	}
}

export const visitorChatService = new VisitorChatService()
