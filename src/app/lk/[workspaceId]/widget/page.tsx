import type { Metadata } from 'next'
import { Suspense } from 'react'

import { PageWrapper } from '@/components/ui'

import { getPreviewState } from './utils'
import { WidgetCustomizer } from './WidgetCustomizer'
import { WidgetCustomizerSkeleton } from './WidgetCustomizerSkeleton'

export const metadata: Metadata = { title: 'Widget' }
export const instant = false

export default async function WidgetPage({
	searchParams
}: PageProps<'/lk/[workspaceId]/widget'>) {
	const { preview, chat } = await searchParams
	const previewState = getPreviewState(preview, chat)

	return (
		<PageWrapper title='Widget'>
			<Suspense fallback={<WidgetCustomizerSkeleton {...previewState} />}>
				<WidgetCustomizer {...previewState} />
			</Suspense>
		</PageWrapper>
	)
}
