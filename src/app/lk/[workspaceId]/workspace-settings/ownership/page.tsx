import type { Metadata } from 'next'
import { Suspense } from 'react'

import { Heading } from '@/components/ui'

import { WorkspaceOwnershipForm } from './WorkspaceOwnershipForm'
import { WorkspaceOwnershipSkeleton } from './WorkspaceOwnershipSkeleton'

export const metadata: Metadata = { title: 'Workspace ownership' }

export default function WorkspaceOwnershipPage() {
	return (
		<>
			<Heading
				title='Ownership'
				description='Transfer your workspace to another team member.'
				className='mb-6'
			/>
			<Suspense fallback={<WorkspaceOwnershipSkeleton />}>
				<WorkspaceOwnershipForm />
			</Suspense>
		</>
	)
}
