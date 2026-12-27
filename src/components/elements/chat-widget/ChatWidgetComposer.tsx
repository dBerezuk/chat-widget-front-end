import { ArrowUp } from 'lucide-react'

import { useMessageForm } from '@/hooks/chat'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'
import type { IWidgetChat } from './chat-widget.types'

interface IChatWidgetComposerProps extends Partial<
	Pick<IWidgetChat, 'onSendMessage' | 'typingConversation'>
> {
	placeholder: string
	showBranding: boolean
	isPreview: boolean
	isSending?: boolean
	isDisabled?: boolean
}

export function ChatWidgetComposer({
	placeholder,
	showBranding,
	isPreview,
	onSendMessage,
	typingConversation,
	isSending,
	isDisabled
}: IChatWidgetComposerProps) {
	const { messageField, message, isSubmitting, onSubmit } = useMessageForm(
		onSendMessage,
		isPreview || !!isDisabled || !!isSending,
		typingConversation
	)

	const isReadOnly =
		isPreview || !onSendMessage || isDisabled || isSending || isSubmitting
	const Composer = isPreview ? 'div' : 'form'

	return (
		<footer
			className={cn(
				WIDGET_CSS_CLASSES.footer,
				'h-26 border-t border-(--widget-border) px-4 pt-3 pb-4'
			)}
		>
			<Composer
				onSubmit={isPreview ? undefined : onSubmit}
				className={cn(
					WIDGET_CSS_CLASSES.composer,
					'flex h-12.5 items-center gap-2 rounded-2xl border border-(--widget-border) bg-(--widget-bg) p-2 pl-3.5'
				)}
			>
				<input
					{...(!isPreview ? messageField : {})}
					readOnly={!!isReadOnly}
					tabIndex={isReadOnly ? -1 : 0}
					aria-label={isPreview ? 'Preview message field' : 'Message'}
					maxLength={5000}
					placeholder={placeholder}
					className={cn(
						WIDGET_CSS_CLASSES.input,
						'min-w-0 flex-1 bg-transparent text-xs text-(--widget-text) outline-none placeholder:text-(--widget-muted)'
					)}
				/>
				<button
					type={isPreview ? 'button' : 'submit'}
					aria-label='Send message'
					aria-hidden={isPreview || undefined}
					disabled={isReadOnly || !message.trim()}
					className={cn(
						WIDGET_CSS_CLASSES.send,
						'flex size-8 shrink-0 items-center justify-center rounded-xl bg-(--widget-accent) text-(--widget-on-accent)',
						!isPreview &&
							'cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-(--widget-accent) disabled:cursor-not-allowed disabled:opacity-60'
					)}
				>
					<ArrowUp className='size-4' strokeWidth={2} aria-hidden='true' />
				</button>
			</Composer>
			<p
				aria-hidden={!showBranding}
				className={cn(
					WIDGET_CSS_CLASSES.branding,
					'mt-3 text-center text-[9px] leading-3 text-(--widget-muted)',
					!showBranding && 'invisible'
				)}
			>
				Powered by <span className='font-medium'>Chat Widget</span>
			</p>
		</footer>
	)
}
