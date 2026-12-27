import { type NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

import { HOSTNAME_REGEX } from '@/constants'
import { widgetService } from '@/services/widget.service'

export async function widgetProxy(request: NextRequest) {
	const key = z
		.uuid()
		.safeParse(request.nextUrl.pathname.split('/').filter(Boolean).at(-1))
	const widget = key.success
		? await widgetService.getByPublicKey(key.data).catch(() => null)
		: null
	const domains =
		widget?.allowedDomains?.filter(domain => HOSTNAME_REGEX.test(domain)) ?? []
	const sources = domains.flatMap(domain =>
		process.env.NODE_ENV !== 'production'
			? [`https://${domain}:*`, `http://${domain}:*`]
			: [`https://${domain}`]
	)
	const frameAncestors = widget ? ["'self'", ...sources].join(' ') : "'none'"
	const response = NextResponse.next()
	response.headers.set(
		'Content-Security-Policy',
		`frame-ancestors ${frameAncestors}`
	)
	response.headers.set('Cache-Control', 'no-store')
	return response
}
