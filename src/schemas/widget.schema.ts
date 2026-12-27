import { z } from 'zod'

import {
	HEX_COLOR_REGEX,
	HOSTNAME_REGEX,
	MAX_WIDGET_CSS_LENGTH
} from '@/constants'
import { isSupportedWidgetCss, parseWidgetDomains } from '@/utils/widget.util'

export const widgetSettingsSchema = z.object({
	brandName: z.string().trim().min(1, 'Enter your team name').max(40),
	title: z.string().trim().min(1, 'Enter a welcome title').max(60),
	description: z.string().trim().max(140),
	welcomeMessage: z.string().trim().min(1, 'Enter a welcome message').max(280),
	placeholder: z.string().trim().min(1, 'Enter a message placeholder').max(70),
	launcherLabel: z.string().trim().max(24),
	primaryColor: z
		.string()
		.regex(HEX_COLOR_REGEX, 'Use a six-digit hex color, such as #0068D9'),
	theme: z.enum(['light', 'dark']),
	position: z.enum(['left', 'right']),
	cornerStyle: z.enum(['soft', 'rounded']),
	launcherIcon: z.enum(['message', 'headset', 'sparkles']),
	showBranding: z.boolean(),
	customCss: z
		.string()
		.max(MAX_WIDGET_CSS_LENGTH, 'CSS is too long')
		.refine(
			isSupportedWidgetCss,
			'Use regular CSS rules without external resources, at-rules or escaped characters.'
		)
})

export const widgetCustomizerSchema = z.object({
	isActive: z.boolean(),
	allowedDomains: z
		.string()
		.refine(
			value =>
				parseWidgetDomains(value).every(domain => HOSTNAME_REGEX.test(domain)),
			'Use hostnames only, such as example.com or shop.example.com'
		),
	settings: widgetSettingsSchema
})

export type TWidgetSettings = z.infer<typeof widgetSettingsSchema>
export type TWidgetCustomizerForm = z.infer<typeof widgetCustomizerSchema>
