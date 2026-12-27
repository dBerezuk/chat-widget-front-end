import dayjs from 'dayjs'

import type { IMessage } from '@/types/conversation.types'

import type { IMessageGroup } from './message-history.types'

export const groupMessages = (messages: IMessage[]) => {
	const groups: IMessageGroup[] = []

	for (const message of messages) {
		const group = groups.at(-1)
		const previous = group?.messages.at(-1)
		const date = dayjs(message.createdAt)
		const showDate = !previous || !date.isSame(previous.createdAt, 'day')

		if (
			group &&
			previous &&
			!showDate &&
			previous.senderType === message.senderType &&
			previous.userId === message.userId &&
			date.diff(previous.createdAt, 'minute', true) <= 5
		) {
			group.messages.push(message)
		} else {
			groups.push({ messages: [message], showDate })
		}
	}

	return groups
}
