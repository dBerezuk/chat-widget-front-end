'use client'

import { Trash2 } from 'lucide-react'

import { ConfirmModal } from '@/components/ui'

import type { TEmployeeRow } from '../employees.types'

import { useRemoveEmployee } from './useRemoveEmployee'

interface IRemoveEmployeeProps {
	employee: TEmployeeRow
}

export function RemoveEmployee({ employee }: IRemoveEmployeeProps) {
	const { isInvitation, name, isPending, onRemove } =
		useRemoveEmployee(employee)

	return (
		<ConfirmModal
			trigger={
				<Trash2 className='size-4' strokeWidth={1.7} aria-hidden='true' />
			}
			triggerProps={{
				variant: 'danger',
				disabled: isPending,
				'aria-label': `${isInvitation ? 'Delete invitation for' : 'Remove'} ${name}`,
				className: 'size-9 min-h-9 p-0'
			}}
			onConfirm={onRemove}
			isPending={isPending}
			confirmLabel={isInvitation ? 'Delete' : 'Remove'}
			title={isInvitation ? 'Delete invitation?' : 'Remove employee?'}
			description={
				isInvitation
					? `Delete the invitation for ${name}? The invitation link will no longer work.`
					: `Remove ${name} from this workspace? They will lose access.`
			}
		/>
	)
}
