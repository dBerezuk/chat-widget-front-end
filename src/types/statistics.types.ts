import type { IConversation, TChatUser } from './conversation.types'
import type {
	EWorkspaceAccessRole,
	IWorkspaceMember
} from './workspace-member.types'
import type { IWorkspace } from './workspace.types'

export interface IDashboardSummary {
	createdToday: number
	waiting: number
	inProgress: number
	closedToday: number
	unanswered: number
}

export interface IConversationActivity {
	date: string
	created: number
	closed: number
}

export interface IWorkloadMember extends Pick<IWorkspaceMember, 'id' | 'role'> {
	user: TChatUser
	openConversations: number
	isAcceptingChats: boolean
	isWorkingNow: boolean
}

export interface IDashboardStatistics {
	period: {
		from: string
		to: string
		days: number
		timezone: string
	}
	summary: IDashboardSummary
	activity: IConversationActivity[]
	workload: {
		unassigned: number
		members: IWorkloadMember[]
	}
	support: {
		isWidgetActive: boolean
		isWorkingNow: boolean
	}
	recentConversations: IConversation[]
}

export interface IUserDashboardSummary {
	totalWorkspaces: number
	ownedWorkspaces: number
	joinedWorkspaces: number
	openConversations: number
	sentMessages: number
	participatedConversations: number
}

export interface IUserDashboardWorkspace
	extends
		Pick<IWorkspace, 'id' | 'title'>,
		Pick<
			IWorkloadMember,
			'openConversations' | 'isAcceptingChats' | 'isWorkingNow'
		> {
	role: EWorkspaceAccessRole
	sentMessages: number
	participatedConversations: number
}

export interface IUserDashboardStatistics {
	period: IDashboardStatistics['period']
	summary: IUserDashboardSummary
	activity: { date: string; messages: number }[]
	workspaces: IUserDashboardWorkspace[]
}
