'use client'

import { Button } from '../button'
import { useModalClose } from '../modal'

interface IConfirmModalActionsProps {
	onConfirm: (onClose: () => void) => void
	isPending?: boolean
	confirmLabel?: string
}

export function ConfirmModalActions({
	onConfirm,
	isPending = false,
	confirmLabel = 'Delete'
}: IConfirmModalActionsProps) {
	const onClose = useModalClose()

	return (
		<div className='flex gap-3'>
			<Button
				variant='secondary'
				onClick={onClose}
				disabled={isPending}
				className='flex-1'
			>
				Cancel
			</Button>

			<Button
				variant='danger'
				onClick={() => onConfirm(onClose)}
				isLoading={isPending}
				className='flex-1'
			>
				{confirmLabel}
			</Button>
		</div>
	)
}
