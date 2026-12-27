import { AreaChartSkeleton, HeatmapChartSkeleton } from '@/components/ui'

import {
	CONVERSATION_CHART,
	CONVERSATION_HEATMAP,
	MESSAGE_CHART
} from './report-charts.data'

interface IReportChartsSkeletonProps {
	days: number
}

export function ReportChartsSkeleton({ days }: IReportChartsSkeletonProps) {
	const tickCount = Math.min(days, 7)

	return (
		<div className='space-y-5'>
			<div className='grid gap-5 xl:grid-cols-2'>
				<AreaChartSkeleton {...CONVERSATION_CHART} tickCount={tickCount} />
				<AreaChartSkeleton {...MESSAGE_CHART} tickCount={tickCount} />
			</div>
			<HeatmapChartSkeleton {...CONVERSATION_HEATMAP} />
		</div>
	)
}
