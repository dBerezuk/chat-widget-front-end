import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AuthSkeleton } from '@/components/elements/auth'

import { AuthRoute } from '../AuthRoute'

export const metadata: Metadata = { title: 'Reset password' }

export default function ResetPasswordPage({
	searchParams
}: PageProps<'/auth/reset-password'>) {
	return (
		<Suspense fallback={<AuthSkeleton mode='reset-password' />}>
			<AuthRoute mode='reset-password' searchParams={searchParams} />
		</Suspense>
	)
}
