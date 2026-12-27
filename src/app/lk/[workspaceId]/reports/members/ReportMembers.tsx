import { Table } from '@/components/ui'
import type { IReportStatistics } from '@/types'

import { REPORT_MEMBER_COLUMNS } from './report-members.data'
import type { IReportMemberRow } from './report-members.types'

interface IReportMembersProps {
	members?: IReportStatistics['members']
	unassigned?: IReportStatistics['unassigned']
	isLoading?: boolean
}

export function ReportMembers({
	members = [],
	unassigned,
	isLoading = false
}: IReportMembersProps) {
	const rows: IReportMemberRow[] = members.map(member => ({
		...member,
		id: member.memberId ?? member.user?.id ?? 'deleted-user'
	}))

	if (unassigned) {
		rows.push({
			id: 'unassigned',
			isUnassigned: true,
			memberId: null,
			user: null,
			role: null,
			sentMessages: null,
			participatedConversations: null,
			createdAssignedConversations: unassigned.createdConversations,
			closedAssignedConversations: unassigned.closedConversations
		})
	}

	return (
		<Table
			variant='compact'
			title='Team performance'
			caption='Team performance report'
			columns={REPORT_MEMBER_COLUMNS}
			data={rows}
			getRowKey={member => member.id}
			isLoading={isLoading}
			emptyTitle='No statistics for this period.'
			tableClassName='min-w-[850px]'
		/>
	)
}
