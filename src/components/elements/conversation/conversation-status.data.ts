import { EConversationStatus } from '@/types/conversation.types'

export const CONVERSATION_STATUS = {
	[EConversationStatus.WAITING]: { label: 'Waiting', variant: 'warning' },
	[EConversationStatus.IN_PROGRESS]: { label: 'Active', variant: 'success' },
	[EConversationStatus.CLOSED]: { label: 'Closed', variant: 'neutral' }
} as const
