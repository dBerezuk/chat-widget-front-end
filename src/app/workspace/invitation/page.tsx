import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AuthLayout } from '@/components/layouts'

import { type IInvitationRouteProps, InvitationRoute } from './InvitationRoute'
import { InvitationSkeleton } from './InvitationSkeleton'

export const metadata: Metadata = {
	title: 'Workspace invitation | Chat Widget',
	robots: { index: false, follow: false },
	referrer: 'no-referrer'
}

export default function Page({ searchParams }: IInvitationRouteProps) {
	return (
		<AuthLayout>
			<Suspense fallback={<InvitationSkeleton />}>
				<InvitationRoute searchParams={searchParams} />
			</Suspense>
		</AuthLayout>
	)
}
