import type { ComponentProps } from 'react'

import { cn } from '@/utils'

import { Modal } from '../modal'

import { ConfirmModalActions } from './ConfirmModalActions'

type TConfirmModalProps = Omit<
	ComponentProps<typeof Modal>,
	'children' | 'icon'
> &
	ComponentProps<typeof ConfirmModalActions>

export function ConfirmModal({
	onConfirm,
	isPending,
	confirmLabel,
	className,
	...props
}: TConfirmModalProps) {
	return (
		<Modal {...props} className={cn('max-w-sm', className)}>
			<ConfirmModalActions
				onConfirm={onConfirm}
				isPending={isPending}
				confirmLabel={confirmLabel}
			/>
		</Modal>
	)
}
