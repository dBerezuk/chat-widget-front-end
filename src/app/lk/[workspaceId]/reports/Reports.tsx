import { use } from 'react'
import { browser } from 'react-dom'

import { StatusBanner } from '@/components/ui'
import type { TReportDateRange } from '@/types'

import { ReportCharts } from './charts'
import { ReportMembers } from './members'
import { ReportsSkeleton } from './ReportsSkeleton'
import { ReportSummary } from './summary'
import { useReportStatistics } from './useReportStatistics'

interface IReportsProps {
	range: TReportDateRange
}

export function Reports({ range }: IReportsProps) {
	use(browser())

	const { data, isPending, error } = useReportStatistics(range)

	return isPending ? (
		<ReportsSkeleton range={range} />
	) : error || !data ? (
		<StatusBanner error={error} />
	) : (
		<div className='space-y-5'>
			<ReportSummary summary={data.summary} />
			<ReportCharts activity={data.activity} heatmap={data.heatmap} />
			<ReportMembers members={data.members} unassigned={data.unassigned} />
		</div>
	)
}
