import { z } from 'zod'

import { widgetService } from '@/services'
import { getWidgetSettings } from '@/utils'

import { EmbeddedWidget } from './EmbeddedWidget'

interface IPublicWidgetRouteProps {
	params: Promise<{ publicKey: string }>
}

export async function PublicWidgetRoute({ params }: IPublicWidgetRouteProps) {
	const { publicKey } = await params

	if (!z.uuid().safeParse(publicKey).success) return null

	const widget = await widgetService.getByPublicKey(publicKey).catch(() => null)

	return (
		widget && (
			<EmbeddedWidget
				publicKey={publicKey}
				settings={getWidgetSettings(widget.settings)}
			/>
		)
	)
}
