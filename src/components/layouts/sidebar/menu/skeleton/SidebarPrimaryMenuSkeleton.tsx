import { useParams } from 'next/navigation'

import type { TWorkspaceParams } from '@/types'

import { SIDEBAR_MENU } from '../sidebar.data'
import { SidebarMenuGroup } from '../SidebarMenuGroup'

export function SidebarPrimaryMenuSkeleton() {
	const { workspaceId } = useParams<TWorkspaceParams>()

	const menu = workspaceId
		? SIDEBAR_MENU.workspace(workspaceId)
		: SIDEBAR_MENU.main

	return (
		<SidebarMenuGroup title={menu.title} loadingCount={menu.items.length} />
	)
}
