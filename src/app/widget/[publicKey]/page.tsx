import type { Metadata, Viewport } from 'next'
import { Suspense } from 'react'

import { PublicWidgetRoute } from './PublicWidgetRoute'

export const metadata: Metadata = {
	title: 'Chat Widget',
	robots: { index: false, follow: false }
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1
}

export default function PublicWidgetPage({
	params
}: PageProps<'/widget/[publicKey]'>) {
	return (
		<div data-widget-embed>
			<Suspense fallback={null}>
				<PublicWidgetRoute params={params} />
			</Suspense>
		</div>
	)
}
