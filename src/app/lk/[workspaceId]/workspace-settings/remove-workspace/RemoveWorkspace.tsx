'use client'

import { ConfirmModal } from '@/components/ui'

import { useRemoveWorkspace } from './useRemoveWorkspace'

export function RemoveWorkspace() {
	const { isPending, onRemove } = useRemoveWorkspace()

	return (
		<ConfirmModal
			trigger='Delete workspace'
			triggerProps={{
				variant: 'menu',
				disabled: isPending,
				className:
					'text-danger hover:bg-danger-soft focus-visible:bg-danger-soft'
			}}
			title='Delete workspace?'
			description='Permanently delete this workspace? This action cannot be undone.'
			onConfirm={onRemove}
			isPending={isPending}
		/>
	)
}
