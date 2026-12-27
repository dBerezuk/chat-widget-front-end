import { X } from 'lucide-react'

import { TypingIndicator } from '@/components/ui'
import { useIsTyping } from '@/hooks/chat'
import type { TWidgetSettings } from '@/schemas'
import type { TConversationRoom } from '@/types/realtime.types'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'

interface IChatWidgetHeaderProps {
	settings: TWidgetSettings
	isPreview: boolean
	typingConversation?: TConversationRoom
	onClose: () => void
}

export function ChatWidgetHeader({
	settings,
	isPreview,
	typingConversation,
	onClose
}: IChatWidgetHeaderProps) {
	const isTyping = useIsTyping(isPreview ? undefined : typingConversation)

	return (
		<header
			className={cn(
				WIDGET_CSS_CLASSES.header,
				'flex h-17.5 items-center gap-3 border-b border-(--widget-border) px-5'
			)}
		>
			<span
				aria-hidden='true'
				className={cn(
					WIDGET_CSS_CLASSES.avatar,
					'flex size-9 shrink-0 items-center justify-center rounded-xl bg-(--widget-soft) text-sm font-semibold text-(--widget-text)'
				)}
			>
				{settings.brandName.trim().charAt(0).toUpperCase() || 'T'}
			</span>
			<div className='min-w-0 flex-1'>
				<p
					className={cn(
						WIDGET_CSS_CLASSES.brand,
						'truncate text-xs font-semibold text-(--widget-text)'
					)}
				>
					{settings.brandName || 'Your team'}
				</p>
				<p
					className={cn(
						WIDGET_CSS_CLASSES.status,
						'mt-1 flex items-center gap-1.5 text-[10px] leading-4 text-(--widget-muted)'
					)}
				>
					<span
						className='size-1.5 shrink-0 rounded-full bg-emerald-500'
						aria-hidden='true'
					/>
					{isTyping ? (
						<TypingIndicator label='Support team is typing' />
					) : (
						<span className='truncate'>Support team</span>
					)}
				</p>
			</div>
			<button
				type='button'
				onClick={onClose}
				aria-label={isPreview ? 'Close widget preview' : 'Close chat'}
				className={cn(
					WIDGET_CSS_CLASSES.close,
					'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--widget-muted) outline-none transition-colors hover:bg-(--widget-soft) focus-visible:ring-2 focus-visible:ring-(--widget-accent) motion-reduce:transition-none'
				)}
			>
				<X className='size-4' strokeWidth={1.7} aria-hidden='true' />
			</button>
		</header>
	)
}
