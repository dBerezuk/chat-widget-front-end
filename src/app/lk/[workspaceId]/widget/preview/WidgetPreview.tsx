import { Monitor, Smartphone } from 'lucide-react'
import { useFormContext, useWatch } from 'react-hook-form'

import { ChatWidget } from '@/components/elements'
import { Switch } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'

import { PreviewCanvas } from './PreviewCanvas'
import { PreviewToolbar } from './PreviewToolbar'
import { usePreviewState } from './usePreviewState'

export function WidgetPreview() {
	const { control } = useFormContext<TWidgetCustomizerForm>()
	const settings = useWatch({ control, name: 'settings' })

	const { isMobile, isOpen, onChangeSize, onChangeOpen } = usePreviewState()

	return (
		<aside className='min-w-0 xl:sticky xl:top-6'>
			<PreviewToolbar>
				<Switch
					aria-label='Mobile preview'
					checked={isMobile}
					onChange={event => onChangeSize(event.target.checked)}
					uncheckedIcon={<Monitor className='size-[18px]' strokeWidth={1.7} />}
					checkedIcon={<Smartphone className='size-[18px]' strokeWidth={1.7} />}
				/>
			</PreviewToolbar>
			<PreviewCanvas isMobile={isMobile}>
				<ChatWidget
					settings={settings}
					isOpen={isOpen}
					isPreview
					onOpenChange={onChangeOpen}
				/>
			</PreviewCanvas>
			<p className='mt-3 text-center text-[11px] leading-5 text-text-muted'>
				Preview updates instantly. Save to keep your changes.
			</p>
		</aside>
	)
}
