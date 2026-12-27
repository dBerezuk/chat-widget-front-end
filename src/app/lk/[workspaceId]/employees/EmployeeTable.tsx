import { use } from 'react'
import { browser } from 'react-dom'

import { PaginationLoader, StatusBanner, Table } from '@/components/ui'
import { useInfiniteScroll } from '@/hooks'

import { EMPLOYEE_COLUMNS, INVITATION_COLUMNS } from './data'
import type { IEmployeeTableProps, TEmployeeRow } from './employees.types'
import { useEmployees } from './useEmployees'

export function EmployeeTable({ view }: IEmployeeTableProps) {
	use(browser())

	const {
		rows,
		isMembers,
		isLoading,
		ownerId,
		error,
		hasMore,
		isFetching,
		isLoadingMore,
		isLoadingMoreError,
		onLoadMore
	} = useEmployees(view)

	const loadMoreRef = useInfiniteScroll({
		isEnabled:
			hasMore && !isLoading && !isFetching && !isLoadingMoreError && !error,
		onLoadMore
	})

	return error && !isLoading ? (
		<StatusBanner error={error} />
	) : (
		<>
			<Table<TEmployeeRow>
				className='rounded-xl border-0 shadow-none'
				caption={isMembers ? 'Workspace employees' : 'Workspace invitations'}
				columns={isMembers ? EMPLOYEE_COLUMNS(ownerId) : INVITATION_COLUMNS}
				data={rows}
				getRowKey={row => row.id}
				isLoading={isLoading}
				emptyTitle={isMembers ? 'No employees yet' : 'No invitations yet'}
				emptyDescription={
					isMembers
						? 'Employees will appear here after they accept a workspace invitation.'
						: 'Workspace invitations that have not been accepted will appear here.'
				}
			/>

			{hasMore && !isLoading && !isLoadingMoreError && (
				<PaginationLoader ref={loadMoreRef} isLoading={isLoadingMore} />
			)}
		</>
	)
}
