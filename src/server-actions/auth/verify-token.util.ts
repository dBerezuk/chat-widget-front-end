import { jwtVerify } from 'jose'

type TTokenType = 'access' | 'refresh'

export async function verifyToken(token: string | undefined, type: TTokenType) {
	if (!token) {
		return false
	}

	const secret =
		type === 'access'
			? process.env.JWT_ACCESS_SECRET
			: process.env.JWT_REFRESH_SECRET

	if (!secret) {
		throw new Error('JWT verification secret is not configured')
	}

	const result = await jwtVerify(token, new TextEncoder().encode(secret), {
		algorithms: ['HS256'],
		audience: type,
		requiredClaims: ['sub', 'exp']
	}).catch(() => null)

	return result?.payload.type === type
}

export async function verifySession(
	accessToken?: string,
	refreshToken?: string
) {
	return (
		(await verifyToken(accessToken, 'access')) ||
		(await verifyToken(refreshToken, 'refresh'))
	)
}
