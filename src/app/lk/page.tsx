import type { Metadata } from 'next'

import { UserDashboardPage } from './dashboard'

export const metadata: Metadata = { title: 'Dashboard' }

export default function AccountPage() {
	return <UserDashboardPage />
}
