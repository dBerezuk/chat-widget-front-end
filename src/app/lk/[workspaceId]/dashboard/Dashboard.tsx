import { use } from 'react'
import { browser } from 'react-dom'

import { StatusBanner } from '@/components/ui'

import { DashboardCharts } from './DashboardCharts'
import { DashboardRecent } from './DashboardRecent'
import { DashboardSkeleton } from './DashboardSkeleton'
import { DashboardSummary } from './DashboardSummary'
import { useDashboardStatistics } from './useDashboardStatistics'
import { DashboardWorkload } from './workload'

interface IDashboardProps {
	days: number
}

export function Dashboard({ days }: IDashboardProps) {
	use(browser())

	const { data, isPending, error } = useDashboardStatistics(days)

	return isPending ? (
		<DashboardSkeleton />
	) : error || !data ? (
		<StatusBanner error={error} />
	) : (
		<div className='space-y-5'>
			<DashboardSummary summary={data.summary} support={data.support} />
			<DashboardCharts activity={data.activity} workload={data.workload} />
			<div className='grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'>
				<DashboardWorkload members={data.workload.members} />
				<DashboardRecent conversations={data.recentConversations} />
			</div>
		</div>
	)
}
