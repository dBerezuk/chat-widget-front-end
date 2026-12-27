import { Headset, MessageCircle, Sparkles } from 'lucide-react'

export const WIDGET_ICONS = {
	message: MessageCircle,
	headset: Headset,
	sparkles: Sparkles
}

export const WIDGET_CSS_CLASSES = {
	panel: 'widget-panel',
	header: 'widget-header',
	avatar: 'widget-avatar',
	brand: 'widget-brand',
	status: 'widget-status',
	close: 'widget-close',
	body: 'widget-body',
	title: 'widget-title',
	description: 'widget-description',
	message: 'widget-message',
	footer: 'widget-footer',
	composer: 'widget-composer',
	input: 'widget-input',
	send: 'widget-send',
	branding: 'widget-branding',
	launcher: 'widget-launcher'
} as const
