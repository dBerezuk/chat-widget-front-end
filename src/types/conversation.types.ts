import type { IApiBaseEntity } from './api.types'
import type { IUser } from './user.types'

export enum EConversationStatus {
	WAITING = 'WAITING',
	IN_PROGRESS = 'IN_PROGRESS',
	CLOSED = 'CLOSED'
}

export enum EMessageSenderType {
	VISITOR = 'VISITOR',
	USER = 'USER'
}

export type TChatUser = Pick<IUser, 'id' | 'firstName' | 'lastName'>

export interface IMessage extends IApiBaseEntity {
	text: string
	senderType: EMessageSenderType
	isRead: boolean
	conversationId: string
	userId: string | null
	user?: TChatUser | null
}

export interface IConversation extends IApiBaseEntity {
	status: EConversationStatus
	closedAt: string | null
	workspaceId: string
	visitorId: string
	assignedMemberId: string | null
	visitor: Pick<IApiBaseEntity, 'id' | 'createdAt'>
	assignedMember: { id: string; user: TChatUser } | null
	messages: IMessage[]
}

export interface IVisitorConversationResponse {
	token?: string
	conversation: IConversation
}
