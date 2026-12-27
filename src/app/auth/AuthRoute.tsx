import { Auth } from '@/components/elements/auth'
import type { TAuthMode } from '@/types'
import { getValidToken } from '@/utils'

interface IAuthRouteProps {
	mode: TAuthMode
	searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function AuthRoute({ mode, searchParams }: IAuthRouteProps) {
	const { invitation, token } = await searchParams

	return (
		<Auth
			mode={mode}
			token={mode === 'reset-password' ? getValidToken(token) : undefined}
			invitationToken={getValidToken(invitation)}
		/>
	)
}
