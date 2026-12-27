import type { Metadata } from 'next'
import { type PropsWithChildren, Suspense } from 'react'

import { ConversationList } from './conversation-list'
import { ConversationSidebarSkeleton } from './conversation-list/ConversationSidebarSkeleton'

export const metadata: Metadata = { title: 'Messages' }

export default function WorkspaceMessagesLayout({
	children
}: PropsWithChildren) {
	return (
		<section
			className='grid h-[calc(100svh-7.5rem)] min-h-112 grid-rows-[minmax(0,1fr)] gap-5 overflow-hidden rounded-2xl border border-border/70 bg-surface p-5 shadow-sm sm:p-6 xl:grid-cols-[300px_minmax(0,1fr)] 2xl:grid-cols-[320px_minmax(0,1fr)] max-xl:[&:has(>[data-conversation-thread])>aside]:hidden'
			aria-label='Messages'
		>
			<Suspense fallback={<ConversationSidebarSkeleton />}>
				<ConversationList />
			</Suspense>
			{children}
		</section>
	)
}
