import type { ReactNode } from 'react'

import { cn } from '@/utils'

import type { IPreviewModeProps } from './preview.types'
import { PreviewWebsite } from './PreviewWebsite'

interface IPreviewCanvasProps extends IPreviewModeProps {
	children?: ReactNode
}

export function PreviewCanvas({ children, isMobile }: IPreviewCanvasProps) {
	return (
		<div className='rounded-2xl border border-border bg-background p-3 sm:p-4'>
			<div
				className={cn(
					'relative mx-auto h-[610px] w-full overflow-hidden rounded-xl border border-border bg-surface shadow-sm [contain:layout_paint] transition-[max-width] duration-300 ease-in-out motion-reduce:transition-none',
					isMobile ? 'max-w-96' : 'max-w-full'
				)}
			>
				<PreviewWebsite />
				{children}
			</div>
		</div>
	)
}
