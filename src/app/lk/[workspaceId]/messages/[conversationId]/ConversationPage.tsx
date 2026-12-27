'use client'

import { useParams } from 'next/navigation'
import { use } from 'react'
import { browser } from 'react-dom'

import { Button, StatusBanner } from '@/components/ui'
import { PAGES } from '@/config'
import type { TWorkspaceParams } from '@/types'
import { EConversationStatus } from '@/types/conversation.types'

import {
	ConversationHeader,
	ConversationThreadSkeleton,
	MessageComposer,
	MessageHistory,
	useConversationThread
} from './conversation-thread'
import { useConversation } from './useConversation'

type TConversationParams = TWorkspaceParams & { conversationId: string }

export function ConversationPage() {
	use(browser())

	const { workspaceId, conversationId } = useParams<TConversationParams>()

	const {
		data: conversation,
		isPending,
		isError,
		error
	} = useConversation(workspaceId, conversationId)

	const { history, send, close } = useConversationThread(
		workspaceId,
		conversationId,
		!!conversation && !isError
	)

	return isPending ? (
		<ConversationThreadSkeleton />
	) : isError || !conversation ? (
		<StatusBanner
			data-conversation-thread
			className='min-h-0 min-w-0'
			error={error}
		>
			<Button
				href={PAGES.workspaceMessages(workspaceId)}
				variant='secondary'
				size='sm'
				scroll={false}
			>
				Back to conversations
			</Button>
		</StatusBanner>
	) : history.isPending ? (
		<ConversationThreadSkeleton />
	) : (
		<section
			key={conversation.id}
			data-conversation-thread
			className='flex min-h-0 min-w-0 flex-col overflow-hidden'
		>
			<ConversationHeader
				conversation={conversation}
				isClosing={close.isPending}
				isSending={send.isPending}
				onClose={onClose => close.mutate(undefined, { onSuccess: onClose })}
			/>
			<MessageHistory history={history} />
			{conversation.status === EConversationStatus.CLOSED ? (
				<p className='mt-3 flex min-h-[54px] items-center justify-center rounded-lg bg-background/45 px-3 py-2.5 text-center text-xs text-text-muted'>
					This conversation is closed.
				</p>
			) : (
				<MessageComposer
					isSending={send.isPending}
					isDisabled={history.isError || close.isPending}
					onSend={async text => {
						await send.mutateAsync(text)
					}}
				/>
			)}
		</section>
	)
}
