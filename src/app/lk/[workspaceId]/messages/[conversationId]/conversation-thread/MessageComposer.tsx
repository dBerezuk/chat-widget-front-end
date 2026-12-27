import { ArrowUp } from 'lucide-react'
import { useParams } from 'next/navigation'
import { useId, useRef } from 'react'

import { Button, Field } from '@/components/ui'
import { useKeyboard } from '@/hooks'
import { useMessageForm } from '@/hooks/chat'
import type { TConversationRoom } from '@/types/realtime.types'

interface IMessageComposerProps {
	isSending: boolean
	isDisabled: boolean
	onSend: (text: string) => Promise<void>
}

export function MessageComposer({
	isSending,
	isDisabled,
	onSend
}: IMessageComposerProps) {
	const conversation = useParams<TConversationRoom>()
	const hintId = useId()
	const formRef = useRef<HTMLFormElement>(null)

	const { messageField, message, isSubmitting, onSubmit } = useMessageForm(
		onSend,
		isSending || isDisabled,
		conversation
	)

	const isReadOnly = isSending || isDisabled || isSubmitting

	useKeyboard(
		{ Enter: () => formRef.current?.requestSubmit() },
		formRef,
		!isReadOnly,
		event => event.target instanceof HTMLTextAreaElement && !event.shiftKey
	)

	return (
		<div className='pt-3'>
			<form
				ref={formRef}
				onSubmit={onSubmit}
				className='flex items-end gap-2 rounded-xl border border-border bg-background/45 p-2 pl-3.5 transition-colors focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/15 motion-reduce:transition-none'
			>
				<Field
					{...messageField}
					type='textarea'
					variant='plain'
					aria-label='Reply'
					aria-describedby={hintId}
					placeholder='Write a message...'
					rows={1}
					maxLength={5000}
					readOnly={isReadOnly}
					wrapperClassName='min-w-0 flex-1 self-center'
					className='field-sizing-content min-h-9 max-h-28 resize-none overflow-y-auto py-2 leading-5'
				/>
				<Button
					type='submit'
					variant='secondary'
					className='size-9 min-h-9 shrink-0 rounded-lg border-0 bg-primary-soft p-0 text-primary hover:bg-primary-soft/70'
					isLoading={isSending || isSubmitting}
					disabled={isReadOnly || !message.trim()}
					aria-label='Send message'
					title='Send message'
				>
					<ArrowUp className='size-5' strokeWidth={1.9} aria-hidden='true' />
				</Button>
			</form>
			<p id={hintId} className='sr-only'>
				Enter to send. Shift + Enter for new line
			</p>
		</div>
	)
}
