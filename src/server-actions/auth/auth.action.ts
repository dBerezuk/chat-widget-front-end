'use server'

import { cookies } from 'next/headers'

import { verifySession } from './verify-token.util'

export async function getIsAuthenticated() {
	const cookieStore = await cookies()

	return verifySession(
		cookieStore.get('accessToken')?.value,
		cookieStore.get('refreshToken')?.value
	)
}
