import { ChatWidgetSkeleton } from '@/components/elements'
import { SwitchSkeleton } from '@/components/ui'

import type { IPreviewStateProps } from './preview.types'
import { PreviewCanvas } from './PreviewCanvas'
import { PreviewToolbar } from './PreviewToolbar'

export function WidgetPreviewSkeleton({
	isMobile,
	isOpen
}: IPreviewStateProps) {
	return (
		<aside className='min-w-0 xl:sticky xl:top-6'>
			<PreviewToolbar>
				<SwitchSkeleton checked={isMobile} label='Loading preview switch' />
			</PreviewToolbar>
			<PreviewCanvas isMobile={isMobile}>
				<ChatWidgetSkeleton isOpen={isOpen} isPreview />
			</PreviewCanvas>
			<p className='mt-3 text-center text-[11px] leading-5 text-text-muted'>
				Preview updates instantly. Save to keep your changes.
			</p>
		</aside>
	)
}
