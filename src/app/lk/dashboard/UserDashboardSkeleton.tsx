import {
	AreaChartSkeleton,
	DonutChartSkeleton,
	MetricCardSkeleton,
	Skeleton
} from '@/components/ui'

import {
	USER_ACTIVITY_CHART,
	USER_DASHBOARD_METRICS,
	USER_MEMBERSHIP_CHART
} from './user-dashboard.data'
import { UserDashboardWorkspaces } from './workspaces'

export function UserDashboardSkeleton() {
	return (
		<div role='status' aria-label='Loading dashboard' className='space-y-5'>
			<div>
				<div className='mb-3 flex h-5 items-center'>
					<Skeleton className='h-4 w-25' />
				</div>
				<div className='grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6'>
					{USER_DASHBOARD_METRICS.map(({ key, label }) => (
						<MetricCardSkeleton key={key} label={label} />
					))}
				</div>
			</div>
			<div className='grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
				<AreaChartSkeleton {...USER_ACTIVITY_CHART} />
				<DonutChartSkeleton {...USER_MEMBERSHIP_CHART} />
			</div>
			<UserDashboardWorkspaces isLoading />
		</div>
	)
}
