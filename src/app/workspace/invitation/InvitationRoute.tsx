import { getIsAuthenticated } from '@/server-actions/auth'
import { workspaceInvitationService } from '@/services'
import { getValidToken } from '@/utils'

import { InvitationPage } from './InvitationPage'

export interface IInvitationRouteProps {
	searchParams: Promise<{ token?: string | string[] }>
}

export async function InvitationRoute({ searchParams }: IInvitationRouteProps) {
	const { token } = await searchParams

	const validToken = getValidToken(token)

	const [isAuthenticated, invitation] = await Promise.all([
		getIsAuthenticated(),
		validToken
			? workspaceInvitationService.getPreview({ token: validToken })
			: null
	])

	return (
		<InvitationPage
			token={invitation ? validToken : undefined}
			invitation={invitation ?? undefined}
			isAuthenticated={isAuthenticated}
		/>
	)
}
