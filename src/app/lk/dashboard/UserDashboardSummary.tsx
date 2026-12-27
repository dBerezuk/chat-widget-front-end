import { MetricCard } from '@/components/ui'
import type { IUserDashboardSummary } from '@/types'

import { USER_DASHBOARD_METRICS } from './user-dashboard.data'

interface IUserDashboardSummaryProps {
	summary: IUserDashboardSummary
}

export function UserDashboardSummary({ summary }: IUserDashboardSummaryProps) {
	return (
		<section aria-label='Current overview'>
			<h2 className='mb-3 text-sm font-medium text-text-secondary'>
				Overview <span className='text-xs text-text-muted'>(UTC)</span>
			</h2>
			<div className='grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6'>
				{USER_DASHBOARD_METRICS.map(({ key, label, icon, variant }) => (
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
