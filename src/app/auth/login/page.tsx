import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AuthSkeleton } from '@/components/elements/auth'

import { AuthRoute } from '../AuthRoute'

export const metadata: Metadata = { title: 'Sign in' }

export default function LoginPage({ searchParams }: PageProps<'/auth/login'>) {
	return (
		<Suspense fallback={<AuthSkeleton mode='login' />}>
			<AuthRoute mode='login' searchParams={searchParams} />
		</Suspense>
	)
}
