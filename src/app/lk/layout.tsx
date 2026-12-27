import type { Metadata } from 'next'
import type { PropsWithChildren } from 'react'

import { MainLayout } from '@/components/layouts'

export const metadata: Metadata = {
	title: {
		default: 'Personal account | Chat Widget',
		template: '%s | Chat Widget'
	},
	robots: { index: false }
}

export default function AccountLayout({ children }: PropsWithChildren) {
	return <MainLayout>{children}</MainLayout>
}
