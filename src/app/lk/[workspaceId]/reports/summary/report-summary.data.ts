import {
	CircleCheck,
	Clock3,
	Headset,
	History,
	MessageCirclePlus,
	MessageSquareWarning,
	MessagesSquare,
	Send,
	UserRoundCheck,
	Users
} from 'lucide-react'

import type { IMetricCardProps } from '@/components/ui'
import type { IReportSummary } from '@/types'

interface IReportMetric extends Pick<
	IMetricCardProps,
	'label' | 'icon' | 'variant'
> {
	key: keyof IReportSummary
	format?: 'duration'
}

export const REPORT_METRICS: IReportMetric[] = [
	{
		key: 'createdConversations',
		label: 'New conversations',
		icon: MessageCirclePlus,
		variant: 'primary'
	},
	{
		key: 'closedConversations',
		label: 'Closed conversations',
		icon: CircleCheck,
		variant: 'success'
	},
	{
		key: 'answeredConversations',
		label: 'Answered',
		icon: Headset,
		variant: 'success'
	},
	{
		key: 'unansweredConversations',
		label: 'Unanswered',
		icon: MessageSquareWarning,
		variant: 'danger'
	},
	{
		key: 'medianFirstResponseSeconds',
		label: 'Median first response',
		icon: Clock3,
		variant: 'warning',
		format: 'duration'
	},
	{
		key: 'averageClosureSeconds',
		label: 'Avg. closure time',
		icon: History,
		variant: 'warning',
		format: 'duration'
	},
	{
		key: 'visitorMessages',
		label: 'Visitor messages',
		icon: MessagesSquare,
		variant: 'info'
	},
	{
		key: 'userMessages',
		label: 'Team messages',
		icon: Send,
		variant: 'primary'
	},
	{
		key: 'activeVisitors',
		label: 'Active visitors',
		icon: Users,
		variant: 'info'
	},
	{
		key: 'returningVisitors',
		label: 'Returning visitors',
		icon: UserRoundCheck,
		variant: 'success'
	}
]
