import { EConversationStatus } from '@/types/conversation.types'

export const CONVERSATION_FILTERS = [
	{ value: 'all', label: 'All' },
	{ value: EConversationStatus.WAITING, label: 'Waiting' },
	{ value: EConversationStatus.IN_PROGRESS, label: 'Active' },
	{ value: EConversationStatus.CLOSED, label: 'Closed' }
] as const
