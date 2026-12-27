import type { Metadata } from 'next'
import type { PropsWithChildren } from 'react'

import { AuthLayout } from '@/components/layouts'

export const metadata: Metadata = {
	title: {
		default: 'Your account | Chat Widget',
		template: '%s | Chat Widget'
	},
	robots: { index: false },
	referrer: 'no-referrer'
}

export default function Layout({ children }: PropsWithChildren) {
	return <AuthLayout>{children}</AuthLayout>
}
