import type { Metadata } from 'next'
import { Suspense } from 'react'

import { Heading } from '@/components/ui'

import { MyGeneralSettingsForm } from './MyGeneralSettingsForm'
import { MyGeneralSettingsSkeleton } from './MyGeneralSettingsSkeleton'

export const metadata: Metadata = { title: 'My settings' }

export default function MySettingsPage() {
	return (
		<>
			<Heading
				title='General'
				description='Manage your chat availability in this workspace.'
				className='mb-6'
			/>
			<Suspense fallback={<MyGeneralSettingsSkeleton />}>
				<MyGeneralSettingsForm />
			</Suspense>
		</>
	)
}
