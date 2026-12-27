export const CONTENT_FIELDS = [
	{
		name: 'brandName',
		label: 'Team or brand name',
		placeholder: 'Your team',
		maxLength: 40,
		type: 'text'
	},
	{
		name: 'title',
		label: 'Welcome title',
		placeholder: 'Good conversations start here.',
		maxLength: 60,
		type: 'text'
	},
	{
		name: 'description',
		label: 'Introduction',
		placeholder: 'Let visitors know how you can help.',
		maxLength: 140,
		type: 'textarea'
	},
	{
		name: 'welcomeMessage',
		label: 'First message',
		placeholder: 'Hi there! How can we help?',
		maxLength: 280,
		type: 'textarea'
	},
	{
		name: 'placeholder',
		label: 'Message placeholder',
		placeholder: 'Write your message…',
		maxLength: 70,
		type: 'text'
	},
	{
		name: 'launcherLabel',
		label: 'Launcher label',
		placeholder: 'Let’s talk',
		maxLength: 24,
		type: 'text'
	}
] as const

export const CONTENT_FIELD_HEIGHTS = {
	text: 'h-11 min-h-11',
	textarea: 'h-24 min-h-24'
} as const

export const CONTENT_PANEL_HEADING = {
	title: 'A familiar voice',
	description: 'Welcome visitors with words that sound like your team.'
}

export const CONTENT_PANEL_HINT =
	'Leave the launcher label empty for an icon-only button.'
