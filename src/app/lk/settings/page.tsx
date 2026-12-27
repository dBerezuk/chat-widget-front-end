import type { Metadata } from 'next'

import { ProfileSettingsPage } from './ProfileSettingsPage'

export const metadata: Metadata = { title: 'Account settings' }

export default function SettingsPage() {
	return <ProfileSettingsPage />
}
