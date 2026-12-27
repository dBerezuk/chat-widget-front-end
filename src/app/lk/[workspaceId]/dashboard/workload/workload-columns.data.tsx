import { ChatAvailabilityBadge } from '@/components/elements'
import {
	type ITableColumn,
	Skeleton,
	TableIdentitySkeleton
} from '@/components/ui'
import type { IWorkloadMember } from '@/types'

import { WorkloadMemberIdentity } from './WorkloadMemberIdentity'

export const WORKLOAD_COLUMNS: ITableColumn<IWorkloadMember>[] = [
	{
		key: 'employee',
		title: 'Employee',
		className: 'w-[45%] pr-3',
		render: member => <WorkloadMemberIdentity member={member} />,
		skeleton: <TableIdentitySkeleton />
	},
	{
		key: 'availability',
		title: 'Availability',
		className: 'w-[36%] pr-3',
		render: member => (
			<ChatAvailabilityBadge
				isAcceptingChats={member.isAcceptingChats}
				isWorkingNow={member.isWorkingNow}
			/>
		),
		skeleton: <Skeleton className='h-6 w-28 rounded-full' />
	},
	{
		key: 'openChats',
		title: 'Open chats',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: member => member.openConversations
	}
]
