import { type ReactNode, Suspense } from 'react'

import { cn } from '@/utils'

import { Heading } from '../heading'

import type { TPageWrapperMenuData } from './page-wrapper.types'
import { PageWrapperSidebar, PageWrapperSidebarSkeleton } from './sidebar'

interface IPageWrapperProps {
	title: string
	actions?: ReactNode
	menuData?: TPageWrapperMenuData
	menuLoadingCount?: number
	sidebarActions?: ReactNode
	children: ReactNode
	className?: string
}

export function PageWrapper({
	title,
	actions,
	menuData,
	menuLoadingCount,
	sidebarActions,
	children,
	className
}: IPageWrapperProps) {
	return (
		<div
			className={cn(
				'rounded-2xl border border-border/70 bg-surface p-5 shadow-lg shadow-text-primary/[0.025] sm:p-6',
				className
			)}
		>
			<header className='mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
				<Heading title={title} variant='page' />

				{actions && (
					<div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
						{actions}
					</div>
				)}
			</header>

			{menuData ? (
				<div className='grid gap-6 lg:min-h-112 lg:grid-cols-[220px_minmax(0,1fr)]'>
					<aside className='border-b border-border/70 pb-5 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0'>
						<Suspense
							fallback={<PageWrapperSidebarSkeleton count={menuLoadingCount} />}
						>
							<PageWrapperSidebar menuData={menuData} />
						</Suspense>

						{sidebarActions && (
							<div className='mt-6 border-t border-border/70 pt-4'>
								{sidebarActions}
							</div>
						)}
					</aside>

					<div className='min-w-0'>{children}</div>
				</div>
			) : (
				children
			)}
		</div>
	)
}
