import type { TChatUser } from './conversation.types'
import type {
	IConversationActivity,
	IDashboardStatistics
} from './statistics.types'
import type { IWorkspaceMember } from './workspace-member.types'

export type TReportDateRange = Pick<
	IDashboardStatistics['period'],
	'from' | 'to'
>

export interface IReportSummary {
	createdConversations: number
	closedConversations: number
	averageClosureSeconds: number | null
	visitorMessages: number
	userMessages: number
	activeVisitors: number
	returningVisitors: number
	answeredConversations: number
	unansweredConversations: number
	medianFirstResponseSeconds: number | null
}

export interface IReportActivity extends IConversationActivity {
	visitorMessages: number
	userMessages: number
}

export interface IReportHeatmap {
	day: number
	hour: number
	conversations: number
}

export interface IReportMember {
	memberId: IWorkspaceMember['id'] | null
	role: IWorkspaceMember['role'] | null
	user: TChatUser | null
	sentMessages: number
	participatedConversations: number
	createdAssignedConversations: number
	closedAssignedConversations: number
}

export interface IReportStatistics {
	period: IDashboardStatistics['period']
	summary: IReportSummary
	activity: IReportActivity[]
	heatmap: IReportHeatmap[]
	members: IReportMember[]
	unassigned: Pick<
		IReportSummary,
		'createdConversations' | 'closedConversations'
	>
}
