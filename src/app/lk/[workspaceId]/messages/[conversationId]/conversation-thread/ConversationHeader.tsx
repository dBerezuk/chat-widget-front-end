import { ArrowLeft, CheckCircle2 } from 'lucide-react'

import { CONVERSATION_STATUS } from '@/components/elements/conversation'
import {
	Avatar,
	Badge,
	Button,
	ConfirmModal,
	TypingIndicator
} from '@/components/ui'
import { PAGES } from '@/config'
import { useIsTyping } from '@/hooks/chat'
import {
	EConversationStatus,
	type IConversation
} from '@/types/conversation.types'

interface IConversationHeaderProps {
	conversation: IConversation
	isClosing: boolean
	isSending: boolean
	onClose: (onClose: () => void) => void
}

export function ConversationHeader({
	conversation,
	isClosing,
	isSending,
	onClose
}: IConversationHeaderProps) {
	const name = `Visitor #${conversation.visitorId.slice(0, 6).toUpperCase()}`
	const status = CONVERSATION_STATUS[conversation.status]
	const assigned = conversation.assignedMember?.user
	const isClosed = conversation.status === EConversationStatus.CLOSED
	const isTyping = useIsTyping(
		isClosed
			? undefined
			: {
					workspaceId: conversation.workspaceId,
					conversationId: conversation.id
				}
	)

	return (
		<header className='flex min-h-14 items-center gap-3 pb-4'>
			<Button
				variant='ghost'
				size='sm'
				href={PAGES.workspaceMessages(conversation.workspaceId)}
				scroll={false}
				aria-label='Back to conversations'
				className='size-9 min-h-9 shrink-0 p-0 xl:hidden'
			>
				<ArrowLeft className='size-5' />
			</Button>
			<Avatar name={name} className='size-10' />
			<div className='min-w-0 flex-1'>
				<h2 className='truncate text-sm font-semibold'>{name}</h2>
				<p className='mt-1 truncate text-xs text-text-muted'>
					{isTyping ? (
						<TypingIndicator label='Visitor is typing' />
					) : assigned ? (
						`Assigned to ${assigned.firstName} ${assigned.lastName}`
					) : (
						'Unassigned'
					)}
				</p>
			</div>
			<Badge variant={status.variant} className='shrink-0'>
				{status.label}
			</Badge>
			{!isClosed && (
				<ConfirmModal
					title='Close conversation?'
					description='The visitor can start a new conversation, but this conversation will no longer accept replies.'
					trigger={
						<>
							<CheckCircle2 className='size-4' aria-hidden='true' />
							Close
						</>
					}
					triggerProps={{
						variant: 'secondary',
						size: 'sm',
						disabled: isClosing || isSending
					}}
					confirmLabel='Close'
					isPending={isClosing}
					onConfirm={onClose}
				/>
			)}
		</header>
	)
}
