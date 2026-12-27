import { Skeleton } from '@/components/ui'
import { DEFAULT_WIDGET_SETTINGS } from '@/constants'
import { cn } from '@/utils'

import type { IChatWidgetProps } from './chat-widget.types'

type TChatWidgetSkeletonProps = Pick<IChatWidgetProps, 'isOpen' | 'isPreview'>

export function ChatWidgetSkeleton({
	isOpen,
	isPreview = false
}: TChatWidgetSkeletonProps) {
	return (
		<div
			className={cn(
				'pointer-events-none right-5 bottom-5 flex w-[calc(100%_-_40px)] max-w-[340px] flex-col items-end gap-3',
				isPreview ? 'absolute' : 'fixed z-50'
			)}
		>
			{isOpen && (
				<div
					className={cn(
						'grid h-[500px] w-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-3xl border border-border bg-surface shadow-lg',
						!isPreview && 'max-h-[calc(100dvh_-_6.75rem)]'
					)}
				>
					<div className='flex h-17.5 items-center gap-3 border-b border-border px-5'>
						<Skeleton className='size-9 shrink-0 rounded-xl' />
						<div className='min-w-0 flex-1 space-y-1'>
							<Skeleton className='h-4 w-24 max-w-full' />
							<div className='flex h-4 items-center gap-1.5'>
								<Skeleton className='size-1.5 shrink-0 rounded-full' />
								<Skeleton className='h-3 w-16 max-w-full' />
							</div>
						</div>
						<Skeleton className='size-8 shrink-0 rounded-full' />
					</div>
					<div className='min-h-0 overflow-hidden px-5 pt-6 pb-5 [scrollbar-gutter:stable]'>
						<Skeleton className='mb-4 size-8 rounded-xl' />
						<Skeleton className='h-7 w-4/5' />
						<Skeleton className='mt-1 h-7 w-3/5' />
						<Skeleton className='mt-3 h-5 w-full' />
						<Skeleton className='h-5 w-4/5' />
						<Skeleton className='mt-6 mb-2 h-4 w-20' />
						<Skeleton className='h-18 rounded-2xl' />
					</div>
					<div className='h-26 border-t border-border px-4 pt-3 pb-4'>
						<div className='flex h-12.5 items-center gap-2 rounded-2xl border border-border p-2 pl-3.5'>
							<Skeleton className='h-3 min-w-0 flex-1' />
							<Skeleton className='size-8 shrink-0 rounded-xl' />
						</div>
						<Skeleton className='mx-auto mt-3 h-3 w-28' />
					</div>
				</div>
			)}
			<Skeleton className='inline-flex h-13 w-auto max-w-full items-center gap-2.5 rounded-full px-4 py-3'>
				<span className='invisible size-5 shrink-0' />
				<span className='invisible min-w-0 max-w-44 truncate text-xs font-semibold'>
					{DEFAULT_WIDGET_SETTINGS.launcherLabel}
				</span>
			</Skeleton>
		</div>
	)
}
