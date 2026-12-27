import dayjs from 'dayjs'
import { Check, CheckCheck } from 'lucide-react'

import { EMessageSenderType, type IMessage } from '@/types/conversation.types'
import { cn } from '@/utils'

interface IMessageBubbleProps {
	message: IMessage
	isLast: boolean
}

export function MessageBubble({ message, isLast }: IMessageBubbleProps) {
	const isOwn = message.senderType === EMessageSenderType.USER
	const Icon = message.isRead ? CheckCheck : Check
	const time = dayjs(message.createdAt).format('HH:mm')
	const receipt = isOwn ? (message.isRead ? 'Read' : 'Sent') : ''

	return (
		<li
			title={[time, receipt].filter(Boolean).join(' · ')}
			className={cn(
				'flex max-w-full flex-wrap items-end gap-x-3 gap-y-1 rounded-xl px-3 py-2 text-sm leading-5',
				isOwn
					? 'rounded-br-sm bg-primary-soft text-text-primary'
					: 'rounded-bl-sm bg-surface-hover text-text-primary'
			)}
		>
			<p className='min-w-0 max-w-full whitespace-pre-wrap wrap-break-word'>
				{message.text}
			</p>
			<span
				className={cn(
					'ml-auto flex shrink-0 items-center gap-1 text-[10px] leading-4 text-text-muted',
					!isLast && 'sr-only'
				)}
			>
				<time dateTime={message.createdAt}>{time}</time>
				{isOwn && (
					<Icon
						className={cn('size-3.5', message.isRead && 'text-primary')}
						aria-label={receipt}
					/>
				)}
			</span>
		</li>
	)
}
