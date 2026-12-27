import { use } from 'react'
import { browser } from 'react-dom'

import { useWorkspaces } from '@/hooks'
import type { TWorkspaceParams } from '@/types'

import { SIDEBAR_MENU } from './sidebar.data'
import { SidebarMenuGroup } from './SidebarMenuGroup'

export function SidebarWorkspaceMenu({ workspaceId }: TWorkspaceParams) {
	use(browser())

	const { workspaces, isPending } = useWorkspaces()
	const role = workspaces.find(item => item.id === workspaceId)?.role
	const menu = SIDEBAR_MENU.workspace(workspaceId)
	const items = menu.items.filter(
		item => role && (!item.roles || item.roles.includes(role))
	)

	return (
		<SidebarMenuGroup
			title={menu.title}
			items={items}
			loadingCount={isPending ? menu.items.length : undefined}
		/>
	)
}
