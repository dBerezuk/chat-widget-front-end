'use client'

import { ConfirmModal } from '@/components/ui'

import { useLeaveWorkspace } from './useLeaveWorkspace'

export function LeaveWorkspace() {
	const { isPending, onLeave } = useLeaveWorkspace()

	return (
		<ConfirmModal
			trigger='Leave workspace'
			triggerProps={{ variant: 'menu', disabled: isPending }}
			title='Leave workspace?'
			description='You will lose access and need a new invitation to rejoin. If you own this workspace, another admin must be available to take over ownership.'
			confirmLabel='Leave'
			onConfirm={onLeave}
			isPending={isPending}
		/>
	)
}
