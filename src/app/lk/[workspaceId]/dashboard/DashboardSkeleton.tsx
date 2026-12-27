import { ConversationListSkeleton } from '@/components/elements/conversation'
import {
	AreaChartSkeleton,
	DonutChartSkeleton,
	MetricCardSkeleton,
	Skeleton
} from '@/components/ui'

import {
	ACTIVITY_CHART,
	ASSIGNMENT_CHART,
	DASHBOARD_METRICS
} from './dashboard.data'
import { DashboardWorkload } from './workload'

export function DashboardSkeleton() {
	return (
		<div role='status' aria-label='Loading dashboard' className='space-y-5'>
			<div>
				<div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
					<div className='flex h-5 items-center'>
						<Skeleton className='h-4 w-25' />
					</div>
					<div className='flex flex-wrap gap-2'>
						<Skeleton className='h-6 w-25 rounded-full' />
						<Skeleton className='h-6 w-36 rounded-full' />
					</div>
				</div>
				<div className='grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-5'>
					{DASHBOARD_METRICS.map(({ key, label }) => (
						<MetricCardSkeleton key={key} label={label} />
					))}
				</div>
			</div>
			<div className='grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
				<AreaChartSkeleton {...ACTIVITY_CHART} />
				<DonutChartSkeleton {...ASSIGNMENT_CHART} />
			</div>
			<div className='grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'>
				<DashboardWorkload isLoading />
				<section className='min-w-0 rounded-xl border border-border bg-background/45 p-4 sm:p-5'>
					<div className='mb-4 flex h-6 items-center justify-between gap-3'>
						<Skeleton className='h-4 w-42 max-w-full' />
						<Skeleton className='h-3 w-11 shrink-0' />
					</div>
					<ConversationListSkeleton count={5} />
				</section>
			</div>
		</div>
	)
}
