'use client'

import { Suspense, useState } from 'react'

import { PageWrapper } from '@/components/ui'

import { getDefaultReportRange, ReportFilters } from './filters'
import { Reports } from './Reports'
import { ReportsSkeleton } from './ReportsSkeleton'

export function ReportsPage() {
	const [range, setRange] = useState(getDefaultReportRange)

	return (
		<PageWrapper
			title='Reports'
			actions={<ReportFilters range={range} onApply={setRange} />}
		>
			<Suspense fallback={<ReportsSkeleton range={range} />}>
				<Reports range={range} />
			</Suspense>
		</PageWrapper>
	)
}
