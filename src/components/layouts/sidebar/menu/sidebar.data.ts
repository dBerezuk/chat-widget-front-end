import {
	ChartNoAxesCombined,
	Contact,
	Headset,
	LayoutDashboard,
	MessagesSquare,
	PanelsTopLeft,
	Settings,
	UserRoundCog,
	Users
} from 'lucide-react'

import { PAGES } from '@/config/pages.config'
import { EWorkspaceAccessRole } from '@/types'

import type { ISidebarMenuConfig } from './sidebar.types'

const MANAGEMENT_ROLES = [
	EWorkspaceAccessRole.OWNER,
	EWorkspaceAccessRole.ADMIN
]

export const SIDEBAR_MENU: ISidebarMenuConfig = {
	main: {
		title: 'Main menu',
		items: [
			{ label: 'Dashboard', href: PAGES.lk, icon: LayoutDashboard },
			{
				label: 'Settings',
				href: PAGES.settings,
				icon: Settings,
				matchNested: true
			}
		]
	},
	support: {
		title: 'Support',
		items: [
			{ label: 'Help & Support', href: PAGES.help, icon: Headset },
			{ label: 'Contact', href: PAGES.contact, icon: Contact }
		]
	},
	workspace(id) {
		return {
			title: 'Workspace menu',
			items: [
				{
					label: 'Dashboard',
					href: PAGES.workspace(id),
					icon: LayoutDashboard,
					roles: MANAGEMENT_ROLES
				},
				{
					label: 'Messages',
					href: PAGES.workspaceMessages(id),
					icon: MessagesSquare,
					matchNested: true
				},
				{
					label: 'Employees',
					href: PAGES.workspaceEmployees(id),
					icon: Users,
					roles: MANAGEMENT_ROLES
				},
				{
					label: 'Widget',
					href: PAGES.workspaceWidget(id),
					icon: PanelsTopLeft,
					roles: MANAGEMENT_ROLES
				},
				{
					label: 'Reports',
					href: PAGES.workspaceReports(id),
					icon: ChartNoAxesCombined,
					roles: MANAGEMENT_ROLES
				},
				{
					label: 'Workspace settings',
					href: PAGES.workspaceSettings(id),
					icon: Settings,
					roles: MANAGEMENT_ROLES,
					matchNested: true
				},
				{
					label: 'My settings',
					href: PAGES.workspaceMySettings(id),
					icon: UserRoundCog,
					matchNested: true
				}
			]
		}
	}
}
