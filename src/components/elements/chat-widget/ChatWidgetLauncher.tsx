import { X } from 'lucide-react'

import type { TWidgetSettings } from '@/schemas'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES, WIDGET_ICONS } from './chat-widget.data'

interface IChatWidgetLauncherProps {
	settings: TWidgetSettings
	isOpen: boolean
	isPreview: boolean
	onToggle: () => void
}

export function ChatWidgetLauncher({
	settings,
	isOpen,
	isPreview,
	onToggle
}: IChatWidgetLauncherProps) {
	const Icon = isOpen ? X : WIDGET_ICONS[settings.launcherIcon]

	return (
		<button
			type='button'
			onClick={onToggle}
			aria-label={`${isOpen ? 'Close' : 'Open'} chat${isPreview ? ' preview' : ''}`}
			aria-expanded={isOpen}
			className={cn(
				WIDGET_CSS_CLASSES.launcher,
				'pointer-events-auto flex h-13 min-w-0 max-w-full cursor-pointer items-center gap-2.5 rounded-full bg-(--widget-accent) px-4 py-3 text-(--widget-on-accent) shadow-lg shadow-black/15 outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-(--widget-accent) focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none'
			)}
		>
			<Icon className='size-5 shrink-0' strokeWidth={1.8} aria-hidden='true' />
			{settings.launcherLabel && (
				<span className='min-w-0 max-w-44 truncate text-xs font-semibold'>
					{settings.launcherLabel}
				</span>
			)}
		</button>
	)
}
