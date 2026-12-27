import { Sparkles } from 'lucide-react'

import type { TWidgetSettings } from '@/schemas'
import { cn } from '@/utils'

import { WIDGET_CSS_CLASSES } from './chat-widget.data'

interface IChatWidgetWelcomeProps {
	settings: TWidgetSettings
}

export function ChatWidgetWelcome({ settings }: IChatWidgetWelcomeProps) {
	return (
		<>
			<div className='mb-4 flex size-8 items-center justify-center rounded-xl bg-(--widget-soft)'>
				<Sparkles
					className='size-4 text-(--widget-text)'
					strokeWidth={1.6}
					aria-hidden='true'
				/>
			</div>
			<h3
				className={cn(
					WIDGET_CSS_CLASSES.title,
					'max-w-64 text-[23px] leading-[1.22] font-semibold tracking-tight text-pretty'
				)}
			>
				{settings.title}
			</h3>
			<p
				className={cn(
					WIDGET_CSS_CLASSES.description,
					'mt-3 text-xs leading-5 text-pretty text-(--widget-muted)'
				)}
			>
				{settings.description}
			</p>
			<div className='mt-6'>
				<p className='mb-2 text-[10px] leading-4 font-medium text-(--widget-muted)'>
					{settings.brandName || 'Your team'}
				</p>
				<p
					className={cn(
						WIDGET_CSS_CLASSES.message,
						'rounded-2xl rounded-tl-sm bg-(--widget-soft) px-4 py-3 text-xs leading-5 text-pretty'
					)}
				>
					{settings.welcomeMessage}
				</p>
			</div>
		</>
	)
}
