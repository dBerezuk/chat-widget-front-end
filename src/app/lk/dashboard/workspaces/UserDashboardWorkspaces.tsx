import { Table } from '@/components/ui'
import type { IUserDashboardWorkspace } from '@/types'

import { WORKSPACE_COLUMNS } from './workspace-columns.data'

interface IUserDashboardWorkspacesProps {
	workspaces?: IUserDashboardWorkspace[]
	isLoading?: boolean
}

export function UserDashboardWorkspaces({
	workspaces = [],
	isLoading = false
}: IUserDashboardWorkspacesProps) {
	return (
		<Table
			variant='compact'
			title='My workspaces'
			caption='My workspace statistics'
			tableClassName='min-w-[780px]'
			columns={WORKSPACE_COLUMNS}
			data={workspaces}
			getRowKey={workspace => workspace.id}
			isLoading={isLoading}
			emptyTitle='No workspaces yet.'
		/>
	)
}
