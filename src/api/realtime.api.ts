import { io, type Socket } from 'socket.io-client'

import { authService } from '@/services/auth.service'
import { cookieService } from '@/services/cookie.service'
import type {
	IRealtimeClientEvents,
	IRealtimeServerEvents
} from '@/types/realtime.types'

export type TRealtimeSocket = Socket<
	IRealtimeServerEvents,
	IRealtimeClientEvents
>

export function createSocket(credentials?: Record<string, unknown>) {
	let lastAccessToken: string | undefined
	let isDisposed = false
	let isRecovering = false
	let hasRetried = false

	const socket: TRealtimeSocket = io(process.env.NEXT_PUBLIC_API_URL, {
		autoConnect: false,
		auth: callback => {
			lastAccessToken = credentials
				? undefined
				: cookieService.get('accessToken')

			callback(credentials ?? { accessToken: lastAccessToken })
		}
	})

	const onRecover = async () => {
		if (credentials || isDisposed || isRecovering || hasRetried) return

		isRecovering = true
		hasRetried = true

		socket.disconnect()

		try {
			const accessToken = cookieService.get('accessToken')

			if (!accessToken || accessToken === lastAccessToken)
				await authService.refresh()

			if (!isDisposed) socket.connect()
		} finally {
			isRecovering = false
		}
	}

	socket.on('connect', () => {
		hasRetried = false
	})

	socket.on('connect_error', () => {
		if (!socket.active) void onRecover()
	})

	socket.on('exception', error => {
		if (error.statusCode === 401) void onRecover()
	})

	socket.on('disconnect', reason => {
		if (reason === 'io server disconnect') void onRecover()
	})

	return {
		socket,
		dispose: () => {
			isDisposed = true

			socket.removeAllListeners()
			socket.disconnect()
		}
	}
}
