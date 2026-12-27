import { type ITableColumn, TableIdentitySkeleton } from '@/components/ui'

import type { IReportMemberRow } from './report-members.types'
import { ReportMemberIdentity } from './ReportMemberIdentity'

export const REPORT_MEMBER_COLUMNS: ITableColumn<IReportMemberRow>[] = [
	{
		key: 'employee',
		title: 'Employee',
		className: 'w-[30%] pr-3',
		render: member => <ReportMemberIdentity member={member} />,
		skeleton: <TableIdentitySkeleton />
	},
	{
		key: 'sentMessages',
		title: 'Sent messages',
		className: 'pr-3',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: member => member.sentMessages?.toLocaleString('en-US') ?? '—'
	},
	{
		key: 'participatedConversations',
		title: 'Participated chats',
		className: 'pr-3',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: member =>
			member.participatedConversations?.toLocaleString('en-US') ?? '—'
	},
	{
		key: 'createdAssignedConversations',
		title: 'Assigned new chats',
		className: 'pr-3',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: member =>
			member.createdAssignedConversations.toLocaleString('en-US')
	},
	{
		key: 'closedAssignedConversations',
		title: 'Assigned closed chats',
		align: 'right',
		cellClassName: 'font-semibold tabular-nums',
		render: member => member.closedAssignedConversations.toLocaleString('en-US')
	}
]
