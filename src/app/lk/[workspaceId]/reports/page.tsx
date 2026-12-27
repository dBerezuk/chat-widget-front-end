import type { Metadata } from 'next'

import { ReportsPage } from './ReportsPage'

export const metadata: Metadata = { title: 'Reports' }

export default function WorkspaceReportsPage() {
	return <ReportsPage />
}
