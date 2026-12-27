import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'
import type { IChatWidgetProps, IWidgetChat } from './chat-widget.types'
import { ChatWidgetComposer } from './ChatWidgetComposer'
import { ChatWidgetHeader } from './ChatWidgetHeader'
import { ChatWidgetMessages } from './ChatWidgetMessages'

interface IChatWidgetPanelProps extends Pick<
	IChatWidgetProps,
	'settings' | 'isOpen'
> {
	isPreview?: boolean
	chat?: IWidgetChat
	onClose: () => void
}

export function ChatWidgetPanel({
	settings,
	isOpen,
	isPreview = false,
	onClose,
	chat
}: IChatWidgetPanelProps) {
	return (
		<section
			aria-label={isPreview ? 'Chat widget preview' : 'Chat widget'}
			aria-hidden={!isOpen}
			inert={!isOpen}
			className={cn(
				WIDGET_CSS_CLASSES.panel,
				'grid h-[500px] w-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-(--widget-radius) border border-(--widget-border) bg-(--widget-bg) text-(--widget-text) shadow-[0_20px_60px_-15px_rgba(0,0,0,0.22)] transition-[opacity,translate] duration-200 motion-reduce:transition-none',
				!isPreview && 'max-h-[calc(100dvh_-_6.75rem)]',
				isOpen
					? 'pointer-events-auto opacity-100'
					: 'pointer-events-none translate-y-2 opacity-0'
			)}
		>
			<ChatWidgetHeader
				settings={settings}
				isPreview={isPreview}
				typingConversation={chat?.typingConversation}
				onClose={onClose}
			/>
			<ChatWidgetMessages
				settings={settings}
				isOpen={isOpen}
				isPreview={isPreview}
				chat={chat}
			/>
			<ChatWidgetComposer
				placeholder={settings.placeholder}
				showBranding={settings.showBranding}
				isPreview={isPreview}
				typingConversation={chat?.typingConversation}
				onSendMessage={chat?.onSendMessage}
				isSending={chat?.isSending}
				isDisabled={chat?.isLoading || chat?.isError}
			/>
		</section>
	)
}
