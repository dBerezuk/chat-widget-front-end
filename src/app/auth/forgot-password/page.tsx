import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AuthSkeleton } from '@/components/elements/auth'

import { AuthRoute } from '../AuthRoute'

export const metadata: Metadata = { title: 'Forgot password' }

export default function ForgotPasswordPage({
	searchParams
}: PageProps<'/auth/forgot-password'>) {
	return (
		<Suspense fallback={<AuthSkeleton mode='forgot-password' />}>
			<AuthRoute mode='forgot-password' searchParams={searchParams} />
		</Suspense>
	)
}
