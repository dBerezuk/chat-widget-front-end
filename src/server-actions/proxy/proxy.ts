import { type NextRequest, NextResponse } from 'next/server'

import { PAGES } from '@/config/pages.config'
import { verifySession } from '@/server-actions/auth/verify-token.util'
import { getValidToken } from '@/utils/token.util'

export async function authProxy(request: NextRequest) {
	const accessToken = request.cookies.get('accessToken')?.value
	const refreshToken = request.cookies.get('refreshToken')?.value

	const isAuthenticated = await verifySession(accessToken, refreshToken)

	const { pathname } = request.nextUrl
	const isPrivatePage =
		pathname === PAGES.lk || pathname.startsWith(`${PAGES.lk}/`)
	const isAuthPage =
		pathname === PAGES.auth || pathname.startsWith(`${PAGES.auth}/`)

	const invitationToken = getValidToken(
		request.nextUrl.searchParams.get('invitation')
	)

	const redirectPath =
		isPrivatePage && !isAuthenticated
			? PAGES.login
			: isAuthPage && isAuthenticated
				? invitationToken
					? PAGES.workspaceInvitation(invitationToken)
					: PAGES.lk
				: undefined

	return redirectPath
		? NextResponse.redirect(new URL(redirectPath, request.url))
		: NextResponse.next()
}
