import { useParams } from 'next/navigation'

import type { TWorkspaceParams } from '@/types'

import { SIDEBAR_MENU } from '../sidebar.data'
import { SidebarMenuGroup } from '../SidebarMenuGroup'

export function SidebarSupportSkeleton() {
	const { workspaceId } = useParams<TWorkspaceParams>()
	return (
		!workspaceId && (
			<SidebarMenuGroup
				title={SIDEBAR_MENU.support.title}
				loadingCount={SIDEBAR_MENU.support.items.length}
			/>
		)
	)
}
