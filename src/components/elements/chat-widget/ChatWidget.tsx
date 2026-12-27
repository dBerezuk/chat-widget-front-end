'use client'

import { cn } from '@/utils'

import type { IChatWidgetProps } from './chat-widget.types'
import { ChatWidgetLauncher } from './ChatWidgetLauncher'
import { ChatWidgetPanel } from './ChatWidgetPanel'
import { useWidgetCustomCss } from './useWidgetCustomCss'
import { getWidgetStyles } from './utils/widget-style.utils'

export function ChatWidget({
	settings,
	isOpen,
	isPreview = false,
	onOpenChange,
	children
}: IChatWidgetProps) {
	const { scopeId, styleRef } = useWidgetCustomCss(settings.customCss)

	return (
		<div
			data-chat-widget={scopeId}
			data-widget-preview={isPreview ? '' : undefined}
			style={getWidgetStyles(settings)}
			className={cn(
				'pointer-events-none bottom-5 flex w-[calc(100%_-_40px)] max-w-[340px] flex-col gap-3',
				isPreview ? 'absolute' : 'fixed z-50',
				settings.position === 'left'
					? 'left-5 items-start'
					: 'right-5 items-end'
			)}
		>
			<style ref={styleRef} />
			{children ?? (
				<ChatWidgetPanel
					settings={settings}
					isOpen={isOpen}
					isPreview={isPreview}
					onClose={() => onOpenChange(false)}
				/>
			)}
			<ChatWidgetLauncher
				settings={settings}
				isOpen={isOpen}
				isPreview={isPreview}
				onToggle={() => onOpenChange(!isOpen)}
			/>
		</div>
	)
}
