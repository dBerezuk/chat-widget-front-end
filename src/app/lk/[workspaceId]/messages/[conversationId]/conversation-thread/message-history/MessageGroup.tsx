import dayjs from 'dayjs'

import { Avatar } from '@/components/ui'
import { EMessageSenderType } from '@/types/conversation.types'
import { cn } from '@/utils'

import type { IMessageGroup } from './message-history.types'
import { MessageBubble } from './MessageBubble'

export function MessageGroup({ messages, showDate }: IMessageGroup) {
	const first = messages[0]
	const isOwn = first.senderType === EMessageSenderType.USER
	const name = isOwn
		? first.user
			? `${first.user.firstName} ${first.user.lastName}`
			: 'Team'
		: 'Visitor'

	return (
		<li>
			{showDate && (
				<div className='mb-5 flex items-center justify-center'>
					<time
						dateTime={first.createdAt}
						className='rounded-full bg-surface px-3 py-1 text-xs text-text-muted'
					>
						{dayjs(first.createdAt).format('MMM D, YYYY')}
					</time>
				</div>
			)}
			<div
				className={cn('flex items-start gap-2.5', isOwn && 'flex-row-reverse')}
			>
				<Avatar
					name={name}
					className={cn(
						'size-8 shrink-0 text-xs',
						!isOwn && 'bg-surface-hover text-text-secondary'
					)}
				/>
				<div
					className={cn(
						'flex min-w-0 max-w-[82%] flex-col gap-1.5 sm:max-w-[72%]',
						isOwn && 'items-end'
					)}
				>
					<p className='text-xs font-medium text-text-secondary'>{name}</p>
					<ul
						className={cn(
							'flex min-w-0 flex-col items-start gap-1',
							isOwn && 'items-end'
						)}
					>
						{messages.map((message, index) => (
							<MessageBubble
								key={message.id}
								message={message}
								isLast={index === messages.length - 1}
							/>
						))}
					</ul>
				</div>
			</div>
		</li>
	)
}
