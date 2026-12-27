import { MetricCard, MetricCardSkeleton, Skeleton } from '@/components/ui'
import type { IReportSummary } from '@/types'

import { formatDuration } from './format-duration.util'
import { REPORT_METRICS } from './report-summary.data'

interface IReportSummaryProps {
	summary?: IReportSummary
	isLoading?: boolean
}

export function ReportSummary({
	summary,
	isLoading = false
}: IReportSummaryProps) {
	return (
		<section aria-label='Report overview'>
			<div className='mb-3 flex h-5 items-center'>
				{isLoading ? (
					<Skeleton className='h-4 w-25' />
				) : (
					<h2 className='text-sm font-medium text-text-secondary'>
						Overview <span className='text-xs text-text-muted'>(UTC)</span>
					</h2>
				)}
			</div>
			<div className='grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-5'>
				{REPORT_METRICS.map(({ key, format, ...metric }) => {
					const value = summary?.[key]
					const formattedValue =
						value == null
							? '—'
							: format === 'duration'
								? formatDuration(value)
								: value.toLocaleString('en-US')

					return isLoading ? (
						<MetricCardSkeleton key={key} label={metric.label} />
					) : (
						<MetricCard key={key} {...metric} value={formattedValue} />
					)
				})}
			</div>
		</section>
	)
}
