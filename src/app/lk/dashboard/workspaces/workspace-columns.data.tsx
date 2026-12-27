import { ChatAvailabilityBadge } from '@/components/elements'
import {
	type ITableColumn,
	Skeleton,
	TableIdentitySkeleton
} from '@/components/ui'
import type { IUserDashboardWorkspace } from '@/types'

import { WorkspaceIdentity } from './WorkspaceIdentity'

export const WORKSPACE_COLUMNS: ITableColumn<IUserDashboardWorkspace>[] = [
	{
		key: 'workspace',
		title: 'Workspace',
		className: 'w-[30%] pr-3',
		render: workspace => <WorkspaceIdentity workspace={workspace} />,
		skeleton: <TableIdentitySkeleton iconClassName='rounded-lg' />
	},
	{
		key: 'availability',
		title: 'Availability',
		className: 'w-[25%] pr-3',
		render: workspace => (
			<ChatAvailabilityBadge
				isAcceptingChats={workspace.isAcceptingChats}
				isWorkingNow={workspace.isWorkingNow}
			/>
		),
		skeleton: <Skeleton className='h-6 w-28 rounded-full' />
	},
	{
		key: 'openChats',
		title: 'Open chats',
		className: 'pr-3',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: workspace => workspace.openConversations.toLocaleString('en-US')
	},
	{
		key: 'sentMessages',
		title: 'Sent messages',
		className: 'pr-3',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: workspace => workspace.sentMessages.toLocaleString('en-US')
	},
	{
		key: 'participatedChats',
		title: 'Participated chats',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: workspace =>
			workspace.participatedConversations.toLocaleString('en-US')
	}
]
