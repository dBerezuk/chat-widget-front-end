import type { IPageWrapperMenuItem } from '@/components/ui'
import { PAGES } from '@/config/pages.config'
import type { IWorkspace } from '@/types'

export const MY_SETTINGS_MENU = (
	id: IWorkspace['id']
): IPageWrapperMenuItem[] => [
	{ label: 'General', href: PAGES.workspaceMySettings(id) },
	{ label: 'Working hours', href: PAGES.workspaceMyWorkingHours(id) }
]
