import dayjs from 'dayjs'

import { AreaChart, DonutChart } from '@/components/ui'
import type { IUserDashboardStatistics } from '@/types'

import {
	USER_ACTIVITY_CHART,
	USER_MEMBERSHIP_CHART
} from './user-dashboard.data'

interface IUserDashboardChartsProps {
	activity: IUserDashboardStatistics['activity']
	summary: IUserDashboardStatistics['summary']
}

export function UserDashboardCharts({
	activity,
	summary
}: IUserDashboardChartsProps) {
	return (
		<div className='grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
			<AreaChart
				title={USER_ACTIVITY_CHART.title}
				description={USER_ACTIVITY_CHART.description}
				categories={activity.map(item => dayjs(item.date).format('MMM D'))}
				series={[
					{
						name: USER_ACTIVITY_CHART.labels[0],
						data: activity.map(item => item.messages),
						color: 'primary'
					}
				]}
			/>
			<DonutChart
				title={USER_MEMBERSHIP_CHART.title}
				description={USER_MEMBERSHIP_CHART.description}
				centerLabel={USER_MEMBERSHIP_CHART.centerLabel}
				items={[
					{
						label: USER_MEMBERSHIP_CHART.labels[0],
						value: summary.ownedWorkspaces,
						color: 'primary'
					},
					{
						label: USER_MEMBERSHIP_CHART.labels[1],
						value: summary.joinedWorkspaces,
						color: 'warning'
					}
				]}
			/>
		</div>
	)
}
