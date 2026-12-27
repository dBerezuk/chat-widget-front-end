import type { ReactNode } from 'react'

import { Skeleton } from '@/components/ui'
import { cn } from '@/utils'

import type { ISidebarMenu } from './sidebar.types'
import { SidebarMenuLinks } from './SidebarMenuLinks'

interface ISidebarMenuGroupProps extends Pick<ISidebarMenu, 'title'> {
	items?: ISidebarMenu['items']
	loadingCount?: number
	isScrollable?: boolean
	children?: ReactNode
}

export function SidebarMenuGroup({
	title,
	items = [],
	loadingCount,
	isScrollable = false,
	children
}: ISidebarMenuGroupProps) {
	return (
		<div>
			<h2 className='mb-1.5 px-2.5 text-[11px] font-medium tracking-wider text-text-muted uppercase'>
				{title}
			</h2>

			{loadingCount !== undefined ? (
				<div
					role='status'
					aria-label={`Loading ${title}`}
					className={cn(
						'space-y-1',
						isScrollable && 'max-h-64 overflow-hidden'
					)}
				>
					{Array.from({ length: loadingCount }, (_, index) => (
						<Skeleton key={index} className='h-11 rounded-lg lg:h-9' />
					))}
				</div>
			) : (
				<SidebarMenuLinks items={items} isScrollable={isScrollable} />
			)}

			{children}
		</div>
	)
}
