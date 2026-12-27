import type { Metadata } from 'next'
import { Suspense } from 'react'

import { WorkingHoursSkeleton } from '@/components/elements/working-hours'
import { Heading } from '@/components/ui'

import { MyWorkingHoursForm } from './MyWorkingHoursForm'

export const metadata: Metadata = { title: 'My working hours' }

export default function MyWorkingHoursPage() {
	return (
		<>
			<Heading
				title='Working hours'
				description='Set your personal working hours and regular days off in this workspace.'
				className='mb-6'
			/>
			<Suspense fallback={<WorkingHoursSkeleton />}>
				<MyWorkingHoursForm />
			</Suspense>
		</>
	)
}
