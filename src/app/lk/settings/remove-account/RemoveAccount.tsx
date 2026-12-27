'use client'

import { ConfirmModal } from '@/components/ui'

import { useRemoveAccount } from './useRemoveAccount'

export function RemoveAccount() {
	const { isPending, onRemove } = useRemoveAccount()

	return (
		<ConfirmModal
			trigger='Delete account'
			triggerProps={{
				variant: 'menu',
				disabled: isPending,
				className:
					'text-danger hover:bg-danger-soft focus-visible:bg-danger-soft'
			}}
			title='Delete account?'
			description='Permanently delete your account? This action cannot be undone. Transfer ownership or delete any workspaces you own first.'
			confirmLabel='Delete account'
			onConfirm={onRemove}
			isPending={isPending}
		/>
	)
}
