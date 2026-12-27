import { Suspense } from 'react'

import { Skeleton } from '@/components/ui'

import { SidebarMenuGroup } from '../SidebarMenuGroup'

import { SidebarPrimaryMenuSkeleton } from './SidebarPrimaryMenuSkeleton'
import { SidebarSupportSkeleton } from './SidebarSupportSkeleton'

export function SidebarMenuSkeleton() {
	return (
		<nav
			aria-label='Account navigation'
			className='min-h-0 flex-1 space-y-5 overflow-y-auto pb-5'
		>
			<Suspense
				fallback={<SidebarMenuGroup title='Workspace menu' loadingCount={7} />}
			>
				<SidebarPrimaryMenuSkeleton />
			</Suspense>

			<SidebarMenuGroup title='Workspaces' loadingCount={1} isScrollable>
				<Skeleton className='mt-1 h-11 rounded-lg lg:h-9' />
			</SidebarMenuGroup>

			<Suspense fallback={null}>
				<SidebarSupportSkeleton />
			</Suspense>
		</nav>
	)
}
