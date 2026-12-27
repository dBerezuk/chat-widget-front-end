import dayjs from 'dayjs'

import { Avatar, Badge, Link } from '@/components/ui'
import { PAGES } from '@/config'
import {
	EMessageSenderType,
	type IConversation
} from '@/types/conversation.types'
import { cn } from '@/utils'

import { CONVERSATION_STATUS } from './conversation-status.data'

interface IConversationItemProps {
	conversation: IConversation
	isSelected?: boolean
	scroll?: boolean
}

export function ConversationItem({
	conversation,
	isSelected = false,
	scroll = false
}: IConversationItemProps) {
	const last = conversation.messages[0]
	const isUnread =
		last?.senderType === EMessageSenderType.VISITOR && !last.isRead
	const name = `Visitor #${conversation.visitorId.slice(0, 6).toUpperCase()}`
	const status = CONVERSATION_STATUS[conversation.status]

	return (
		<li>
			<Link
				href={PAGES.workspaceConversation(
					conversation.workspaceId,
					conversation.id
				)}
				scroll={scroll}
				aria-current={isSelected ? 'page' : undefined}
				className={cn(
					'flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-3 text-left font-normal text-text-primary no-underline outline-none hover:no-underline transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus motion-reduce:transition-none',
					isSelected && 'bg-primary-soft hover:bg-primary-soft'
				)}
			>
				<Avatar
					name={name}
					className={cn(
						'size-9 shrink-0 text-xs',
						isSelected
							? 'bg-surface/60'
							: 'bg-surface-hover text-text-secondary'
					)}
				/>
				<div className='min-w-0 flex-1'>
					<div className='flex items-center justify-between gap-2'>
						<span
							className={cn(
								'truncate text-sm font-medium',
								isSelected && 'text-primary'
							)}
						>
							{name}
						</span>
						<time
							dateTime={conversation.updatedAt}
							className='shrink-0 text-[10px] text-text-muted'
						>
							{dayjs(conversation.updatedAt).format(
								dayjs(conversation.updatedAt).isSame(dayjs(), 'day')
									? 'HH:mm'
									: 'MMM D'
							)}
						</time>
					</div>
					<div className='mt-1 flex min-w-0 items-center gap-1.5'>
						<p
							className={cn(
								'min-w-0 flex-1 truncate text-xs text-text-secondary',
								isUnread && 'font-semibold text-text-primary'
							)}
						>
							{last?.senderType === EMessageSenderType.USER && 'Team: '}
							{last?.text ?? 'No messages'}
						</p>
						<Badge
							variant={status.variant}
							className='shrink-0 px-1.5 py-0.5 text-[10px] leading-4'
						>
							{status.label}
						</Badge>
						{isUnread && (
							<span
								className='size-1.5 shrink-0 rounded-full bg-primary'
								aria-label='Unread message'
							/>
						)}
					</div>
				</div>
			</Link>
		</li>
	)
}
