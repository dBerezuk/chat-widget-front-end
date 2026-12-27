import dayjs from 'dayjs'
import { Check, CheckCheck } from 'lucide-react'

import { EMessageSenderType, type IMessage } from '@/types/conversation.types'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'

interface IChatWidgetMessageItemProps {
	message: IMessage
}

export function ChatWidgetMessageItem({
	message
}: IChatWidgetMessageItemProps) {
	const isOwn = message.senderType === EMessageSenderType.VISITOR
	const Icon = message.isRead ? CheckCheck : Check

	return (
		<li
			className={cn('flex flex-col gap-1', isOwn ? 'items-end' : 'items-start')}
		>
			{!isOwn && message.user && (
				<span className='text-[10px] text-(--widget-muted)'>
					{message.user.firstName} {message.user.lastName}
				</span>
			)}
			<p
				className={cn(
					WIDGET_CSS_CLASSES.message,
					'max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2.5 text-xs leading-5',
					isOwn
						? 'rounded-tr-sm bg-(--widget-accent) text-(--widget-on-accent)'
						: 'rounded-tl-sm bg-(--widget-soft)'
				)}
			>
				{message.text}
			</p>
			<span className='flex items-center gap-1 text-[10px] text-(--widget-muted)'>
				{dayjs(message.createdAt).format('HH:mm')}
				{isOwn && (
					<Icon
						className='size-3'
						aria-label={message.isRead ? 'Read' : 'Sent'}
					/>
				)}
			</span>
		</li>
	)
}
