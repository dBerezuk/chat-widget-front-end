import { type ReactNode, Suspense } from 'react'

import { PageWrapper, Skeleton } from '@/components/ui'
import type { TWorkspaceParams } from '@/types'

import { RemoveWorkspace } from './remove-workspace'
import { WORKSPACE_SETTINGS_MENU } from './settings.data'

interface IWorkspaceSettingsLayoutProps {
	children: ReactNode
	params: Promise<TWorkspaceParams>
}

async function getMenuData(params: IWorkspaceSettingsLayoutProps['params']) {
	const { workspaceId } = await params
	return WORKSPACE_SETTINGS_MENU(workspaceId)
}

export default function WorkspaceSettingsLayout({
	children,
	params
}: IWorkspaceSettingsLayoutProps) {
	return (
		<PageWrapper
			title='Workspace settings'
			menuData={getMenuData(params)}
			sidebarActions={
				<Suspense fallback={<Skeleton className='h-11 rounded-lg lg:h-9' />}>
					<RemoveWorkspace />
				</Suspense>
			}
		>
			{children}
		</PageWrapper>
	)
}
