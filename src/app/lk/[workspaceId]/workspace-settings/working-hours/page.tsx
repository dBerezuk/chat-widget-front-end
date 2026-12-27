import type { Metadata } from 'next'
import { Suspense } from 'react'

import { WorkingHoursSkeleton } from '@/components/elements/working-hours'
import { Heading } from '@/components/ui'

import { WorkspaceWorkingHoursForm } from './WorkspaceWorkingHoursForm'

export const metadata: Metadata = { title: 'Workspace working hours' }

export default function WorkspaceWorkingHoursPage() {
	return (
		<>
			<Heading
				title='Working hours'
				description='Set your team’s working hours and regular days off.'
				className='mb-6'
			/>
			<Suspense fallback={<WorkingHoursSkeleton />}>
				<WorkspaceWorkingHoursForm />
			</Suspense>
		</>
	)
}
