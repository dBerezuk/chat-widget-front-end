import { useAtomValue } from 'jotai'
import { useCallback, useEffect, useRef } from 'react'

import { TYPING_IDLE_TIMEOUT, TYPING_INTERVAL } from '@/constants'
import { chatSocketAtom } from '@/stores/chat-socket.store'
import type { TConversationRoom } from '@/types/realtime.types'

export function useSendTyping(
	conversation?: TConversationRoom,
	isEnabled = true
) {
	const socket = useAtomValue(chatSocketAtom)
	const workspaceId = conversation?.workspaceId
	const conversationId = conversation?.conversationId
	const lastSent = useRef(0)
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

	const onStopTyping = useCallback(() => {
		clearTimeout(timer.current)

		if (
			lastSent.current &&
			socket?.connected &&
			workspaceId &&
			conversationId
		) {
			socket.volatile.emit('conversation:typing', {
				workspaceId,
				conversationId,
				isTyping: false
			})
		}

		lastSent.current = 0
	}, [socket, workspaceId, conversationId])

	useEffect(() => {
		return onStopTyping
	}, [onStopTyping, isEnabled])

	const onTyping = (value: string) => {
		if (!isEnabled || !socket?.connected || !workspaceId || !conversationId)
			return

		if (!value.trim()) {
			onStopTyping()
			return
		}

		const now = Date.now()
		if (now - lastSent.current >= TYPING_INTERVAL) {
			socket.volatile.emit('conversation:typing', {
				workspaceId,
				conversationId,
				isTyping: true
			})

			lastSent.current = now
		}

		clearTimeout(timer.current)
		timer.current = setTimeout(onStopTyping, TYPING_IDLE_TIMEOUT)
	}

	return { onTyping, onStopTyping }
}
