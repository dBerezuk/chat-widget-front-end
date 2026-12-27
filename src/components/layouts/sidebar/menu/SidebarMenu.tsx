import { useParams } from 'next/navigation'
import { Suspense } from 'react'

import { CreateWorkspace } from '@/components/elements'
import type { TWorkspaceParams } from '@/types'

import { SIDEBAR_MENU } from './sidebar.data'
import { SidebarMenuGroup } from './SidebarMenuGroup'
import { SidebarWorkspaceMenu } from './SidebarWorkspaceMenu'
import { SidebarWorkspaces } from './SidebarWorkspaces'

export function SidebarMenu() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	return (
		<nav
			aria-label='Account navigation'
			className='min-h-0 flex-1 space-y-5 overflow-y-auto pb-5'
		>
			{workspaceId ? (
				<Suspense
					fallback={
						<SidebarMenuGroup title='Workspace menu' loadingCount={7} />
					}
				>
					<SidebarWorkspaceMenu workspaceId={workspaceId} />
				</Suspense>
			) : (
				<SidebarMenuGroup {...SIDEBAR_MENU.main} />
			)}

			<Suspense
				fallback={
					<SidebarMenuGroup title='Workspaces' loadingCount={1} isScrollable>
						<CreateWorkspace />
					</SidebarMenuGroup>
				}
			>
				<SidebarWorkspaces workspaceId={workspaceId} />
			</Suspense>

			{!workspaceId && <SidebarMenuGroup {...SIDEBAR_MENU.support} />}
		</nav>
	)
}
