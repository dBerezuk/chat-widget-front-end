import { useAtomValue } from 'jotai'
import { useEffect, useMemo, useState } from 'react'

import { TYPING_EXPIRATION } from '@/constants'
import { chatSocketAtom } from '@/stores/chat-socket.store'
import type {
	IConversationTypingEvent,
	TConversationRoom
} from '@/types/realtime.types'

export function useIsTyping(conversation?: TConversationRoom) {
	const socket = useAtomValue(chatSocketAtom)

	const workspaceId = conversation?.workspaceId
	const conversationId = conversation?.conversationId

	const scope = useMemo(
		() => ({ socket, workspaceId, conversationId }),
		[socket, workspaceId, conversationId]
	)
	const [typingScope, setTypingScope] = useState<typeof scope | null>(null)

	useEffect(() => {
		const { socket, workspaceId, conversationId } = scope

		if (!socket || !workspaceId || !conversationId) return

		const timers = new Map<string, ReturnType<typeof setTimeout>>()

		const onStop = (sourceId: string) => {
			clearTimeout(timers.get(sourceId))

			timers.delete(sourceId)

			setTypingScope(timers.size > 0 ? scope : null)
		}

		const onTyping = (event: IConversationTypingEvent) => {
			if (
				event.workspaceId !== workspaceId ||
				event.conversationId !== conversationId
			)
				return

			if (!event.isTyping) {
				onStop(event.sourceId)
				return
			}

			clearTimeout(timers.get(event.sourceId))
			timers.set(
				event.sourceId,
				setTimeout(() => onStop(event.sourceId), TYPING_EXPIRATION)
			)
			setTypingScope(scope)
		}

		const clearTimers = () => {
			timers.forEach(timer => clearTimeout(timer))
			timers.clear()
		}

		const onDisconnect = () => {
			clearTimers()
			setTypingScope(null)
		}

		socket.on('conversation:typing', onTyping)
		socket.on('disconnect', onDisconnect)

		return () => {
			socket.off('conversation:typing', onTyping)
			socket.off('disconnect', onDisconnect)

			clearTimers()
		}
	}, [scope])

	return typingScope === scope
}
