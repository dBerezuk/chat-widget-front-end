'use client'

import { Button } from '@/components/ui'

import { useLogout } from './useLogout'

export function Logout() {
	const { onLogout, isPending } = useLogout()

	return (
		<Button variant='menu' onClick={onLogout} isLoading={isPending}>
			Log out
		</Button>
	)
}
