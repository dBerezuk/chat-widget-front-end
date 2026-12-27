import { useForm, useWatch } from 'react-hook-form'

import type { TConversationRoom } from '@/types/realtime.types'

import { useSendTyping } from './useSendTyping'

interface IMessageForm {
	message: string
}

export function useMessageForm(
	send?: (message: string) => void | Promise<void>,
	isDisabled = false,
	typingConversation?: TConversationRoom
) {
	const form = useForm<IMessageForm>({
		defaultValues: { message: '' }
	})

	const message = useWatch({ control: form.control, name: 'message' })
	const { isSubmitting } = form.formState

	const { onTyping, onStopTyping } = useSendTyping(
		typingConversation,
		!!send && !isDisabled && !isSubmitting
	)

	const messageField = form.register('message', {
		onChange: event => onTyping(event.target.value),
		onBlur: onStopTyping
	})

	const onSubmit = form.handleSubmit(async values => {
		const text = values.message.trim()
		if (!send || !text || isDisabled || isSubmitting) return

		onStopTyping()

		try {
			await send(text)
			form.reset()
		} catch {}
	})

	return { messageField, message, isSubmitting, onSubmit }
}
