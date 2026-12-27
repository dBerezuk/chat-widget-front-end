import { type ReactNode, Suspense } from 'react'

import { PageWrapper, Skeleton } from '@/components/ui'
import type { TWorkspaceParams } from '@/types'

import { LeaveWorkspace } from './leave-workspace'
import { MY_SETTINGS_MENU } from './settings.data'

interface IMySettingsLayoutProps {
	children: ReactNode
	params: Promise<TWorkspaceParams>
}

async function getMenuData(params: IMySettingsLayoutProps['params']) {
	const { workspaceId } = await params

	return MY_SETTINGS_MENU(workspaceId)
}

export default function MySettingsLayout({
	children,
	params
}: IMySettingsLayoutProps) {
	return (
		<PageWrapper
			title='My settings'
			menuData={getMenuData(params)}
			menuLoadingCount={2}
			sidebarActions={
				<Suspense fallback={<Skeleton className='h-11 rounded-lg lg:h-9' />}>
					<LeaveWorkspace />
				</Suspense>
			}
		>
			{children}
		</PageWrapper>
	)
}
