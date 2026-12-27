import type { IMessage } from '@/types/conversation.types'

export interface IMessageGroup {
	messages: [IMessage, ...IMessage[]]
	showDate: boolean
}
