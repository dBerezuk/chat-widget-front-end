import { useParams } from 'next/navigation'

import { ConversationItem } from '@/components/elements/conversation'
import { Link } from '@/components/ui'
import { PAGES } from '@/config'
import type { TWorkspaceParams } from '@/types'
import type { IConversation } from '@/types/conversation.types'

interface IDashboardRecentProps {
	conversations: IConversation[]
}

export function DashboardRecent({ conversations }: IDashboardRecentProps) {
	const { workspaceId } = useParams<TWorkspaceParams>()

	return (
		<section className='min-w-0 rounded-xl border border-border bg-background/45 p-4 sm:p-5'>
			<div className='mb-4 flex items-center justify-between gap-3'>
				<h2 className='font-semibold'>Recent conversations</h2>
				<Link href={PAGES.workspaceMessages(workspaceId)} className='text-xs'>
					View all
				</Link>
			</div>
			{conversations.length ? (
				<ul className='space-y-1'>
					{conversations.map(conversation => (
						<ConversationItem
							key={conversation.id}
							conversation={conversation}
							scroll
						/>
					))}
				</ul>
			) : (
				<p className='py-8 text-center text-sm text-text-muted'>
					No conversations yet.
				</p>
			)}
		</section>
	)
}
