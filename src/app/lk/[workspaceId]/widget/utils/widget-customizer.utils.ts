import type { IWidget } from '@/types'
import { getWidgetSettings } from '@/utils'

export function getWidgetFormValues(widget?: IWidget) {
	return {
		isActive: widget?.isActive ?? true,
		allowedDomains: widget?.allowedDomains.join('\n') ?? '',
		settings: getWidgetSettings(widget?.settings)
	}
}
