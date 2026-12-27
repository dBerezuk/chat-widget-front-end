import { Suspense } from 'react'

import { Heading } from '@/components/ui'

import { WorkspaceSettingsForm } from './WorkspaceSettingsForm'
import { WorkspaceSettingsSkeleton } from './WorkspaceSettingsSkeleton'

export function WorkspaceSettingsPage() {
	return (
		<>
			<Heading
				title='Workspace details'
				description='Manage your workspace name and description.'
				className='mb-6'
			/>

			<Suspense fallback={<WorkspaceSettingsSkeleton />}>
				<WorkspaceSettingsForm />
			</Suspense>
		</>
	)
}
