import type { Metadata } from 'next'

import { StatusBanner } from '@/components/ui'

export const metadata: Metadata = { title: 'Language' }

export default function LanguageSettingsPage() {
	return <StatusBanner variant='under-development' />
}
