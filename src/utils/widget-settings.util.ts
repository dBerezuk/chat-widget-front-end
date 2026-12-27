import { DEFAULT_WIDGET_SETTINGS } from '@/constants'
import { widgetSettingsSchema } from '@/schemas'
import type { IJsonObject } from '@/types'

export function getWidgetSettings(value?: IJsonObject) {
	const settings = widgetSettingsSchema.safeParse({
		...DEFAULT_WIDGET_SETTINGS,
		...value,
		customCss: ''
	})

	const customCss = value?.customCss

	return {
		...(settings.success ? settings.data : DEFAULT_WIDGET_SETTINGS),
		customCss: typeof customCss === 'string' ? customCss : ''
	}
}
