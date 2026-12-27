import { Building2 } from 'lucide-react'
import { use } from 'react'
import { browser } from 'react-dom'

import { CreateWorkspace } from '@/components/elements'
import { PAGES } from '@/config/pages.config'
import { useWorkspaces } from '@/hooks'
import type { IWorkspace } from '@/types'

import { SidebarMenuGroup } from './SidebarMenuGroup'

interface ISidebarWorkspacesProps {
	workspaceId?: IWorkspace['id']
}

export function SidebarWorkspaces({ workspaceId }: ISidebarWorkspacesProps) {
	use(browser())

	const { workspaces, isPending } = useWorkspaces()

	const items = workspaces.map(workspace => ({
		label: workspace.title,
		href: PAGES.workspaceEntry(workspace),
		icon: Building2,
		isActive: workspace.id === workspaceId
	}))

	return (
		<SidebarMenuGroup
			title='Workspaces'
			items={items}
			isScrollable
			loadingCount={isPending ? 1 : undefined}
		>
			<CreateWorkspace />
		</SidebarMenuGroup>
	)
}
