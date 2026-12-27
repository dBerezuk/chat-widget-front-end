import type { Metadata } from 'next'

import { StatusBanner } from '@/components/ui'

export const metadata: Metadata = { title: 'Notifications' }

export default function NotificationSettingsPage() {
	return <StatusBanner variant='under-development' />
}
