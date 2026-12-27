import { Badge, MetricCard } from '@/components/ui'
import type { IDashboardStatistics, IDashboardSummary } from '@/types'

import { DASHBOARD_METRICS } from './dashboard.data'

interface IDashboardSummaryProps {
	summary: IDashboardSummary
	support: IDashboardStatistics['support']
}

export function DashboardSummary({ summary, support }: IDashboardSummaryProps) {
	return (
		<section aria-label='Current overview'>
			<div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
				<h2 className='text-sm font-medium text-text-secondary'>
					Overview <span className='text-xs text-text-muted'>(UTC)</span>
				</h2>
				<div className='flex flex-wrap gap-2'>
					<Badge variant={support.isWidgetActive ? 'success' : 'neutral'}>
						Widget {support.isWidgetActive ? 'active' : 'inactive'}
					</Badge>
					<Badge variant={support.isWorkingNow ? 'success' : 'neutral'}>
						{support.isWorkingNow
							? 'Within working hours'
							: 'Outside working hours'}
					</Badge>
				</div>
			</div>
			<div className='grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-5'>
				{DASHBOARD_METRICS.map(({ key, label, icon, variant }) => (
					<MetricCard
						key={key}
						label={label}
						icon={icon}
						variant={variant}
						value={summary[key].toLocaleString('en-US')}
					/>
				))}
			</div>
		</section>
	)
}
