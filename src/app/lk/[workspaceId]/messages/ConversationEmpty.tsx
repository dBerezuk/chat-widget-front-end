import { MessageCircle } from 'lucide-react'

export function ConversationEmpty() {
	return (
		<div className='hidden min-w-0 items-center justify-center rounded-xl bg-background/45 p-8 text-center xl:flex'>
			<div className='max-w-64'>
				<MessageCircle
					className='mx-auto mb-4 size-10 text-text-muted'
					strokeWidth={1.4}
					aria-hidden='true'
				/>
				<h2 className='font-semibold'>Select a conversation</h2>
				<p className='mt-2 text-sm text-text-secondary'>
					Choose a conversation to view messages and reply.
				</p>
			</div>
		</div>
	)
}
