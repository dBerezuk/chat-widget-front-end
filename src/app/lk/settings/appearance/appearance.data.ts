export const ACCENT_COLORS = [
	{
		value: 'blue',
		name: 'Ocean blue',
		description: 'Clear and familiar. Our default.',
		color: 'light-dark(#0068d9, #3385e5)'
	},
	{
		value: 'teal',
		name: 'Calm teal',
		description: 'A fresh, balanced workspace.',
		color: 'light-dark(#0f766e, #5eead4)'
	},
	{
		value: 'violet',
		name: 'Soft violet',
		description: 'A little creativity in your day.',
		color: 'light-dark(#6d28d9, #c4b5fd)'
	},
	{
		value: 'orange',
		name: 'Warm orange',
		description: 'Warm and full of energy.',
		color: 'light-dark(#c2410c, #fdba74)'
	},
	{
		value: 'rose',
		name: 'Muted rose',
		description: 'A friendly, personal touch.',
		color: 'light-dark(#be185d, #f9a8d4)'
	}
] as const

export type TAccentColor = (typeof ACCENT_COLORS)[number]
