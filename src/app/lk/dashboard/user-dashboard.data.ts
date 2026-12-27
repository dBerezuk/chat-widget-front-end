import {
	Building2,
	Crown,
	MessageCircle,
	MessagesSquare,
	Send,
	Users
} from 'lucide-react'

import type { IMetricCardProps } from '@/components/ui'
import type { IUserDashboardSummary } from '@/types'

interface IUserDashboardMetric extends Pick<
	IMetricCardProps,
	'label' | 'icon' | 'variant'
> {
	key: keyof IUserDashboardSummary
}

export const USER_DASHBOARD_METRICS: IUserDashboardMetric[] = [
	{
		key: 'totalWorkspaces',
		label: 'Workspaces',
		icon: Building2,
		variant: 'primary'
	},
	{
		key: 'ownedWorkspaces',
		label: 'Owned workspaces',
		icon: Crown,
		variant: 'success'
	},
	{
		key: 'joinedWorkspaces',
		label: 'Joined workspaces',
		icon: Users,
		variant: 'info'
	},
	{
		key: 'openConversations',
		label: 'Open chats',
		icon: MessageCircle,
		variant: 'warning'
	},
	{
		key: 'sentMessages',
		label: 'Sent messages',
		icon: Send,
		variant: 'primary'
	},
	{
		key: 'participatedConversations',
		label: 'Participated chats',
		icon: MessagesSquare,
		variant: 'info'
	}
]

export const USER_ACTIVITY_CHART = {
	title: 'Message activity',
	description: 'Your sent messages per day (UTC)',
	labels: ['Messages']
}

export const USER_MEMBERSHIP_CHART = {
	title: 'Workspace membership',
	description: 'Your current workspaces',
	centerLabel: 'Workspaces',
	labels: ['Owned', 'Joined']
}
