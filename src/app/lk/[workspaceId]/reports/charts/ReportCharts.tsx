import dayjs from 'dayjs'

import { AreaChart, HeatmapChart } from '@/components/ui'
import type { IReportStatistics } from '@/types'

import {
	CONVERSATION_CHART,
	CONVERSATION_HEATMAP,
	MESSAGE_CHART
} from './report-charts.data'

interface IReportChartsProps {
	activity: IReportStatistics['activity']
	heatmap: IReportStatistics['heatmap']
}

export function ReportCharts({ activity, heatmap }: IReportChartsProps) {
	const categories = activity.map(item => dayjs(item.date).format('MMM D'))
	const values = new Map(
		heatmap.map(item => [`${item.day}:${item.hour}`, item.conversations])
	)
	const rows = CONVERSATION_HEATMAP.rowLabels.map((label, day) => ({
		label,
		values: CONVERSATION_HEATMAP.columns.map(
			(_, hour) => values.get(`${day + 1}:${hour}`) ?? 0
		)
	}))

	return (
		<div className='space-y-5'>
			<div className='grid gap-5 xl:grid-cols-2'>
				<AreaChart
					title={CONVERSATION_CHART.title}
					description={CONVERSATION_CHART.description}
					categories={categories}
					series={[
						{
							name: CONVERSATION_CHART.labels[0],
							data: activity.map(item => item.created),
							color: 'primary'
						},
						{
							name: CONVERSATION_CHART.labels[1],
							data: activity.map(item => item.closed),
							color: 'success'
						}
					]}
				/>
				<AreaChart
					title={MESSAGE_CHART.title}
					description={MESSAGE_CHART.description}
					categories={categories}
					series={[
						{
							name: MESSAGE_CHART.labels[0],
							data: activity.map(item => item.visitorMessages),
							color: 'info'
						},
						{
							name: MESSAGE_CHART.labels[1],
							data: activity.map(item => item.userMessages),
							color: 'primary'
						}
					]}
				/>
			</div>
			<HeatmapChart
				title={CONVERSATION_HEATMAP.title}
				description={CONVERSATION_HEATMAP.description}
				columns={CONVERSATION_HEATMAP.columns}
				valueLabel={CONVERSATION_HEATMAP.valueLabel}
				labelInterval={CONVERSATION_HEATMAP.labelInterval}
				rows={rows}
			/>
		</div>
	)
}
