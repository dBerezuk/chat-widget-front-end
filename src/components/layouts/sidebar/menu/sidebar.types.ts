import type { LucideIcon } from 'lucide-react'

import type { EWorkspaceAccessRole, IWorkspace } from '@/types'

export interface ISidebarMenuItem {
	label: string
	href: string
	icon: LucideIcon
	isActive?: boolean
	matchNested?: boolean
	roles?: EWorkspaceAccessRole[]
}

export interface ISidebarMenu {
	title: string
	items: ISidebarMenuItem[]
}

export interface ISidebarMenuConfig {
	main: ISidebarMenu
	support: ISidebarMenu
	workspace(id: IWorkspace['id']): ISidebarMenu
}
