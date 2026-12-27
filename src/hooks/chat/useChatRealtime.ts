import { useQueryClient } from '@tanstack/react-query'
import { useSetAtom } from 'jotai'
import { useCallback, useMemo } from 'react'

import type { TRealtimeSocket } from '@/api'
import { useSocket } from '@/hooks'
import { chatSocketAtom } from '@/stores/chat-socket.store'
import type { TRealtimeScope } from '@/types/realtime.types'
import { getChatEvents } from '@/utils/chat'

export function useChatRealtime({
	workspaceId,
	publicKey,
	visitorToken,
	isEnabled = true
}: TRealtimeScope) {
	const client = useQueryClient()
	const setSocket = useSetAtom(chatSocketAtom)

	const credentials = useMemo(
		() => (publicKey ? { publicKey, visitorToken } : undefined),
		[publicKey, visitorToken]
	)

	const onSetup = useCallback(
		(socket: TRealtimeSocket) => {
			const scope: TRealtimeScope = workspaceId
				? { workspaceId }
				: { publicKey: publicKey!, visitorToken }

			const { onSync, onConversation, onMessage, onRead } = getChatEvents(
				client,
				scope
			)

			const onConnect = () => {
				if (workspaceId) {
					socket
						.timeout(5000)
						.emit('workspace:join', { workspaceId }, error => {
							if (!error && socket.connected) onSync()
						})
				} else {
					onSync()
				}
			}

			socket.on('connect', onConnect)

			if (publicKey) {
				socket.on('connect_error', () => {
					if (!socket.active) onSync()
				})

				socket.on('exception', error => {
					if (error.statusCode === 401) onSync()
				})
			}

			socket.on('conversation:created', onConversation)
			socket.on('conversation:updated', onConversation)
			socket.on('conversation:closed', onConversation)
			socket.on('message:created', onMessage)
			socket.on('messages:read', onRead)

			setSocket(socket)

			return () => {
				setSocket(current => (current === socket ? null : current))
			}
		},
		[client, workspaceId, publicKey, visitorToken, setSocket]
	)

	useSocket({
		credentials,
		onSetup,
		isEnabled: isEnabled && (!!workspaceId || (!!publicKey && !!visitorToken))
	})
}
