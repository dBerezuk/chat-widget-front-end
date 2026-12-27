import { ButtonSkeleton, Skeleton, TabsSkeleton } from '@/components/ui'

import { ContentPanelSkeleton } from './panels/content'
import type { IPreviewStateProps } from './preview/preview.types'
import { WidgetPreviewSkeleton } from './preview/WidgetPreviewSkeleton'
import { WIDGET_TAB_LIST_CLASS, WIDGET_TABS } from './widget-customizer.data'

export function WidgetCustomizerSkeleton({
	isMobile,
	isOpen
}: IPreviewStateProps) {
	return (
		<div role='status' aria-label='Loading widget customizer'>
			<div className='mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5'>
				<div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
					<div className='flex min-w-28 items-center gap-2'>
						<Skeleton className='size-1.5 shrink-0 rounded-full' />
						<Skeleton className='h-4 w-24' />
					</div>
					<Skeleton className='h-4 w-28' />
				</div>
				<div className='flex flex-wrap gap-2'>
					<ButtonSkeleton className='px-3 [&>span]:gap-1.5'>
						<span aria-hidden='true' className='size-3.5' />
						Reset
					</ButtonSkeleton>
					<ButtonSkeleton>Save changes</ButtonSkeleton>
				</div>
			</div>
			<div className='grid items-start gap-6 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]'>
				<div className='min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-5'>
					<TabsSkeleton
						items={WIDGET_TABS}
						listClassName={WIDGET_TAB_LIST_CLASS}
					>
						<ContentPanelSkeleton />
					</TabsSkeleton>
				</div>
				<WidgetPreviewSkeleton isMobile={isMobile} isOpen={isOpen} />
			</div>
		</div>
	)
}
