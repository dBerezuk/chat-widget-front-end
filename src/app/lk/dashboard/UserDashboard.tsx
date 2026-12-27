import { use } from 'react'
import { browser } from 'react-dom'

import { StatusBanner } from '@/components/ui'

import { UserDashboardCharts } from './UserDashboardCharts'
import { UserDashboardSkeleton } from './UserDashboardSkeleton'
import { UserDashboardSummary } from './UserDashboardSummary'
import { useUserDashboardStatistics } from './useUserDashboardStatistics'
import { UserDashboardWorkspaces } from './workspaces'

interface IUserDashboardProps {
	days: number
}

export function UserDashboard({ days }: IUserDashboardProps) {
	use(browser())

	const { data, isPending, error } = useUserDashboardStatistics(days)

	return isPending ? (
		<UserDashboardSkeleton />
	) : error || !data ? (
		<StatusBanner error={error} />
	) : (
		<div className='space-y-5'>
			<UserDashboardSummary summary={data.summary} />
			<UserDashboardCharts activity={data.activity} summary={data.summary} />
			<UserDashboardWorkspaces workspaces={data.workspaces} />
		</div>
	)
}
