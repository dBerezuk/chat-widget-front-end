import type { Metadata } from 'next'

import { StatusBanner } from '@/components/ui'

export const metadata: Metadata = { title: 'Workspace notifications' }

export default function WorkspaceNotificationsPage() {
	return <StatusBanner variant='under-development' />
}
