import type { TReportDateRange } from '@/types'

import { ReportChartsSkeleton } from './charts'
import { getReportDays } from './filters'
import { ReportMembers } from './members'
import { ReportSummary } from './summary'

interface IReportsSkeletonProps {
	range: TReportDateRange
}

export function ReportsSkeleton({ range }: IReportsSkeletonProps) {
	return (
		<div role='status' aria-label='Loading reports' className='space-y-5'>
			<ReportSummary isLoading />
			<ReportChartsSkeleton days={getReportDays(range)} />
			<ReportMembers isLoading />
		</div>
	)
}
