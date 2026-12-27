import { Suspense } from 'react'

import { Heading } from '@/components/ui'

import { AccountSettingsForm } from './account-settings/AccountSettingsForm'
import { AccountSettingsSkeleton } from './account-settings/AccountSettingsSkeleton'

export function ProfileSettingsPage() {
	return (
		<>
			<Heading
				title='Account details'
				description='Update your personal details and password.'
				className='mb-6'
			/>

			<Suspense fallback={<AccountSettingsSkeleton />}>
				<AccountSettingsForm />
			</Suspense>
		</>
	)
}
