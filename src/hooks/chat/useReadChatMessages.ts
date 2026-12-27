import { useMutation } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'

import type { EMessageSenderType, IMessage } from '@/types/conversation.types'

export function useReadChatMessages(
	messages: IMessage[],
	senderType: EMessageSenderType,
	isEnabled: boolean,
	read: (id: string) => Promise<void>
) {
	const lastRead = useRef<string>(undefined)

	const latest = messages.findLast(
		message => message.senderType === senderType && !message.isRead
	)

	const { mutate } = useMutation({
		mutationFn: read,
		onError: () => {
			lastRead.current = undefined
		}
	})

	useEffect(() => {
		const onRead = () => {
			if (
				!isEnabled ||
				!latest ||
				document.visibilityState !== 'visible' ||
				lastRead.current === latest.id
			)
				return

			lastRead.current = latest.id
			mutate(latest.id)
		}

		onRead()
		document.addEventListener('visibilitychange', onRead)

		return () => document.removeEventListener('visibilitychange', onRead)
	}, [isEnabled, latest, mutate])
}
