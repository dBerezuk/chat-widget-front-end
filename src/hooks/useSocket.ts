import { useEffect } from 'react'

import { createSocket, type TRealtimeSocket } from '@/api'

interface IUseSocketOptions {
	onSetup: (socket: TRealtimeSocket) => void | (() => void)
	credentials?: Record<string, unknown>
	isEnabled?: boolean
}

export function useSocket({
	onSetup,
	credentials,
	isEnabled = true
}: IUseSocketOptions) {
	useEffect(() => {
		if (!isEnabled) return

		const { socket, dispose } = createSocket(credentials)

		const cleanup = onSetup(socket)
		socket.connect()

		return () => {
			cleanup?.()
			dispose()
		}
	}, [onSetup, credentials, isEnabled])
}
