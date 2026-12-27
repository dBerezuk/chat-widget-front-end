'use client'

import { useRef, useState } from 'react'

import { ChatWidget } from '@/components/elements/chat-widget'
import { ChatWidgetPanel } from '@/components/elements/chat-widget/ChatWidgetPanel'
import type { TWidgetSettings } from '@/schemas'

import { useEmbedSize, useVisitorChat } from './hooks'

interface IEmbeddedWidgetProps {
	settings: TWidgetSettings
	publicKey: string
}

export function EmbeddedWidget({ settings, publicKey }: IEmbeddedWidgetProps) {
	const [isOpen, setIsOpen] = useState(false)

	const ref = useRef<HTMLDivElement>(null)

	useEmbedSize(ref, settings.position, isOpen)

	const { onInitialize, chat } = useVisitorChat(publicKey, isOpen)

	const onOpenChange = (open: boolean) => {
		if (open) onInitialize()

		setIsOpen(open)
	}

	return (
		<div ref={ref}>
			<ChatWidget
				settings={settings}
				isOpen={isOpen}
				onOpenChange={onOpenChange}
			>
				<ChatWidgetPanel
					settings={settings}
					isOpen={isOpen}
					onClose={() => onOpenChange(false)}
					chat={chat}
				/>
			</ChatWidget>
		</div>
	)
}
