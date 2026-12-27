import type { Metadata } from 'next'
import { Suspense } from 'react'

import { AuthSkeleton } from '@/components/elements/auth'

import { AuthRoute } from '../AuthRoute'

export const metadata: Metadata = { title: 'Create an account' }

export default function RegisterPage({
	searchParams
}: PageProps<'/auth/register'>) {
	return (
		<Suspense fallback={<AuthSkeleton mode='register' />}>
			<AuthRoute mode='register' searchParams={searchParams} />
		</Suspense>
	)
}
