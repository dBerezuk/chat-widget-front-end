import type { TWidgetSettings } from '@/schemas'

export const MAX_WIDGET_CSS_LENGTH = 20_000

export const DEFAULT_WIDGET_SETTINGS: TWidgetSettings = {
	brandName: 'Your team',
	title: 'Good conversations start here.',
	description: 'A question, an idea, a little help. We are here for you.',
	welcomeMessage:
		'Hi there! Tell us what is on your mind and our team will help you out.',
	placeholder: 'Write your message…',
	launcherLabel: 'Let’s talk',
	primaryColor: '#0068d9',
	theme: 'light',
	position: 'right',
	cornerStyle: 'rounded',
	launcherIcon: 'message',
	showBranding: true,
	customCss: ''
}
