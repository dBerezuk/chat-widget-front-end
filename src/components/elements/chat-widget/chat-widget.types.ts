import type { ReactNode } from 'react'

import type { TWidgetSettings } from '@/schemas'
import type { IMessage } from '@/types/conversation.types'
import type { TConversationRoom } from '@/types/realtime.types'

export interface IWidgetChat {
	messages: IMessage[]
	typingConversation?: TConversationRoom
	isLoading: boolean
	isSending: boolean
	isError: boolean
	isClosed: boolean
	hasMore: boolean
	isLoadingMore: boolean
	onLoadMore: () => void
	onSendMessage: (message: string) => Promise<void> | void
}

export interface IChatWidgetProps {
	settings: TWidgetSettings
	isOpen: boolean
	isPreview?: boolean
	onOpenChange: (isOpen: boolean) => void
	children?: ReactNode
}
