import type { IConversation, IMessage } from './conversation.types'

export interface IMessagesReadEvent {
	conversationId: string
	workspaceId: string
	visitorId: string
	messageId: string
	messageCreatedAt: string
	senderType: IMessage['senderType']
	count: number
}

export type TConversationRoom = Pick<IConversation, 'workspaceId'> & {
	conversationId: IConversation['id']
}

export interface IConversationTyping extends TConversationRoom {
	isTyping: boolean
}

export interface IConversationTypingEvent extends IConversationTyping {
	sourceId: string
}

export interface IRealtimeException {
	statusCode: number
	message: string | string[]
}

export interface IRealtimeServerEvents {
	'conversation:created': (conversation: IConversation) => void
	'conversation:updated': (conversation: IConversation) => void
	'conversation:closed': (conversation: IConversation) => void
	'message:created': (message: IMessage) => void
	'messages:read': (event: IMessagesReadEvent) => void
	'conversation:typing': (event: IConversationTypingEvent) => void
	exception: (error: IRealtimeException) => void
}

export interface IRealtimeClientEvents {
	'conversation:typing': (event: IConversationTyping) => void
	'workspace:join': (
		payload: { workspaceId: string },
		acknowledge: (result: { room: string }) => void
	) => void
}

export type TRealtimeScope =
	| {
			workspaceId: string
			publicKey?: never
			visitorToken?: never
			isEnabled?: boolean
	  }
	| {
			workspaceId?: never
			publicKey: string
			visitorToken?: string
			isEnabled?: boolean
	  }
