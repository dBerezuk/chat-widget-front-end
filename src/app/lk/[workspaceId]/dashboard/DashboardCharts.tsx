import dayjs from 'dayjs'

import { AreaChart, DonutChart } from '@/components/ui'
import type { IDashboardStatistics } from '@/types'

import { ACTIVITY_CHART, ASSIGNMENT_CHART } from './dashboard.data'

interface IDashboardChartsProps {
	activity: IDashboardStatistics['activity']
	workload: IDashboardStatistics['workload']
}

export function DashboardCharts({ activity, workload }: IDashboardChartsProps) {
	const assigned = workload.members.reduce(
		(total, member) => total + member.openConversations,
		0
	)

	return (
		<div className='grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
			<AreaChart
				title={ACTIVITY_CHART.title}
				description={ACTIVITY_CHART.description}
				categories={activity.map(item => dayjs(item.date).format('MMM D'))}
				series={[
					{
						name: ACTIVITY_CHART.labels[0],
						data: activity.map(item => item.created),
						color: 'primary'
					},
					{
						name: ACTIVITY_CHART.labels[1],
						data: activity.map(item => item.closed),
						color: 'success'
					}
				]}
			/>
			<DonutChart
				title={ASSIGNMENT_CHART.title}
				description={ASSIGNMENT_CHART.description}
				centerLabel={ASSIGNMENT_CHART.centerLabel}
				items={[
					{
						label: ASSIGNMENT_CHART.labels[0],
						value: assigned,
						color: 'primary'
					},
					{
						label: ASSIGNMENT_CHART.labels[1],
						value: workload.unassigned,
						color: 'warning'
					}
				]}
			/>
		</div>
	)
}
