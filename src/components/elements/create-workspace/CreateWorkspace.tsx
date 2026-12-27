'use client'

import { Building2, Plus } from 'lucide-react'

import { Modal } from '@/components/ui'

import { CreateWorkspaceForm } from './CreateWorkspaceForm'

export function CreateWorkspace() {
	return (
		<Modal
			trigger={
				<>
					<Plus className='size-[18px] shrink-0' aria-hidden='true' />
					Create workspace
				</>
			}
			triggerProps={{
				variant: 'secondary',
				className:
					'mt-1 w-full justify-start gap-2.5 border-transparent px-2.5 font-normal text-text-secondary lg:min-h-9 lg:py-1.5'
			}}
			title='Create workspace'
			description='A dedicated space for your team, widgets, and customer conversations.'
			icon={<Building2 className='size-11' strokeWidth={1.4} />}
		>
			<CreateWorkspaceForm />
		</Modal>
	)
}
