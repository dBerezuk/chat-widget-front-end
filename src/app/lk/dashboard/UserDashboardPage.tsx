'use client'

import { Suspense, useState } from 'react'

import { Dropdown, PageWrapper } from '@/components/ui'
import { DEFAULT_STATISTICS_DAYS, STATISTICS_PERIODS } from '@/constants'

import { UserDashboard } from './UserDashboard'
import { UserDashboardSkeleton } from './UserDashboardSkeleton'

export function UserDashboardPage() {
	const [days, setDays] = useState(String(DEFAULT_STATISTICS_DAYS))

	return (
		<PageWrapper
			title='Dashboard'
			actions={
				<Dropdown
					value={days}
					options={STATISTICS_PERIODS}
					onChange={setDays}
					label='Activity period'
				/>
			}
		>
			<Suspense fallback={<UserDashboardSkeleton />}>
				<UserDashboard days={Number(days)} />
			</Suspense>
		</PageWrapper>
	)
}
