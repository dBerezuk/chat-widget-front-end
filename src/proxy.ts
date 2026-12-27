import type { NextRequest } from 'next/server'

import { PAGES } from '@/config/pages.config'
import { authProxy, widgetProxy } from '@/server-actions/proxy'

export function proxy(request: NextRequest) {
	return request.nextUrl.pathname.startsWith(`${PAGES.widget}/`)
		? widgetProxy(request)
		: authProxy(request)
}

export const config = {
	matcher: ['/lk/:path*', '/auth/:path*', '/widget/:publicKey']
}
