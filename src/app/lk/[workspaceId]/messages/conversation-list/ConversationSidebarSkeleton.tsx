import { ConversationListSkeleton } from '@/components/elements/conversation'
import { Heading, Skeleton, TabsSkeleton } from '@/components/ui'

import { CONVERSATION_FILTERS } from './conversation-list.data'

export function ConversationSidebarSkeleton() {
	return (
		<aside className='flex min-h-0 min-w-0 flex-col overflow-hidden xl:border-r xl:border-border/70 xl:pr-5'>
			<div className='space-y-3 pb-3'>
				<Heading title='Messages' variant='page' className='mb-4' />
				<Skeleton className='h-10 w-full rounded-lg' />
			</div>
			<TabsSkeleton
				items={CONVERSATION_FILTERS}
				listClassName='shrink-0'
				panelClassName='mt-4 flex min-h-0 flex-1 flex-col'
			>
				<ConversationListSkeleton />
			</TabsSkeleton>
		</aside>
	)
}
