import { CheckCircle2 } from 'lucide-react'

import { Badge, ButtonSkeleton, Skeleton } from '@/components/ui'

import { MessageHistorySkeleton } from './message-history/MessageHistorySkeleton'

export function ConversationThreadSkeleton() {
	return (
		<section
			data-conversation-thread
			aria-label='Loading conversation'
			role='status'
			className='flex min-h-0 min-w-0 flex-col overflow-hidden'
		>
			<header className='flex min-h-14 items-center gap-3 pb-4'>
				<Skeleton className='size-9 shrink-0 xl:hidden' />
				<Skeleton className='size-10 shrink-0 rounded-full' />
				<div className='flex min-w-0 flex-1 flex-col gap-1'>
					<Skeleton className='h-5 w-32 max-w-full' />
					<Skeleton className='h-4 w-24 max-w-full' />
				</div>
				<Skeleton className='flex h-auto w-auto shrink-0 rounded-full'>
					<Badge className='invisible'>Waiting</Badge>
				</Skeleton>
				<ButtonSkeleton size='sm' className='shrink-0'>
					<CheckCircle2 className='size-4' />
					Close
				</ButtonSkeleton>
			</header>
			<div className='min-h-0 flex-1 overflow-y-auto rounded-xl bg-background/45 p-3 sm:p-5 [scrollbar-gutter:stable] [overflow-anchor:none]'>
				<div className='flex min-h-full flex-col'>
					<MessageHistorySkeleton />
				</div>
			</div>
			<Skeleton className='mt-3 h-[54px] shrink-0 rounded-xl' />
		</section>
	)
}
