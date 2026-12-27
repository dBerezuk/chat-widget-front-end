import type { IPageWrapperMenuItem } from '@/components/ui'
import { PAGES } from '@/config/pages.config'
import type { IWorkspace } from '@/types'

export const WORKSPACE_SETTINGS_MENU = (
	id: IWorkspace['id']
): IPageWrapperMenuItem[] => [
	{ label: 'General', href: PAGES.workspaceSettings(id) },
	{ label: 'Ownership', href: PAGES.workspaceOwnership(id) },
	{ label: 'Notifications', href: PAGES.workspaceNotifications(id) },
	{ label: 'Working hours', href: PAGES.workspaceWorkingHours(id) }
]
