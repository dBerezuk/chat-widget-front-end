import {
	CircleCheck,
	Clock3,
	MessageCirclePlus,
	MessageSquareWarning,
	MessagesSquare
} from 'lucide-react'

import type { IDashboardMetric } from './dashboard.types'

export const ACTIVITY_CHART = {
	title: 'Conversation activity',
	description: 'Created and closed conversations per day (UTC)',
	labels: ['Created', 'Closed']
}

export const ASSIGNMENT_CHART = {
	title: 'Chat assignment',
	description: 'Current open conversations',
	centerLabel: 'Open chats',
	labels: ['Assigned', 'Unassigned']
}

export const DASHBOARD_METRICS: IDashboardMetric[] = [
	{
		key: 'createdToday',
		label: 'New today',
		icon: MessageCirclePlus,
		variant: 'primary'
	},
	{
		key: 'waiting',
		label: 'Waiting',
		icon: Clock3,
		variant: 'warning'
	},
	{
		key: 'inProgress',
		label: 'Active chats',
		icon: MessagesSquare,
		variant: 'info'
	},
	{
		key: 'closedToday',
		label: 'Closed today',
		icon: CircleCheck,
		variant: 'success'
	},
	{
		key: 'unanswered',
		label: 'Unanswered',
		icon: MessageSquareWarning,
		variant: 'danger'
	}
]
