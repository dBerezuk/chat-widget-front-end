import { WEEK_DAYS } from '@/constants'

export const CONVERSATION_CHART = {
	title: 'Conversation activity',
	description: 'Created and closed conversations per day (UTC)',
	labels: ['Created', 'Closed']
}

export const MESSAGE_CHART = {
	title: 'Message activity',
	description: 'Visitor and team messages per day (UTC)',
	labels: ['Visitors', 'Team']
}

export const CONVERSATION_HEATMAP = {
	title: 'Conversation activity by hour',
	description: 'New conversations by weekday and hour (UTC)',
	columns: Array.from(
		{ length: 24 },
		(_, hour) => `${String(hour).padStart(2, '0')}:00`
	),
	rowLabels: WEEK_DAYS.map(day => day.shortLabel),
	valueLabel: 'conversations',
	labelInterval: 3
}
