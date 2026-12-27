import { useParams } from 'next/navigation'

import { Link, Skeleton, Table } from '@/components/ui'
import { PAGES } from '@/config'
import type { IWorkloadMember, TWorkspaceParams } from '@/types'

import { WORKLOAD_COLUMNS } from './workload-columns.data'

interface IDashboardWorkloadProps {
	members?: IWorkloadMember[]
	isLoading?: boolean
}

export function DashboardWorkload({
	members = [],
	isLoading = false
}: IDashboardWorkloadProps) {
	const { workspaceId } = useParams<TWorkspaceParams>()

	return (
		<Table
			variant='compact'
			title='Team workload'
			caption='Team workload'
			actions={
				isLoading ? (
					<Skeleton className='h-3 w-24 shrink-0' />
				) : (
					<Link
						href={PAGES.workspaceEmployees(workspaceId)}
						className='text-xs'
					>
						View employees
					</Link>
				)
			}
			columns={WORKLOAD_COLUMNS}
			data={members}
			getRowKey={member => member.id}
			isLoading={isLoading}
			emptyTitle='No employees yet.'
		/>
	)
}
