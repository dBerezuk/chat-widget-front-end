import { Table } from '@/components/ui'

import { EMPLOYEE_COLUMNS, INVITATION_COLUMNS } from './data'
import type { IEmployeeTableProps, TEmployeeRow } from './employees.types'

export function EmployeeTableSkeleton({ view }: IEmployeeTableProps) {
	return (
		<Table<TEmployeeRow>
			className='rounded-xl border-0 shadow-none'
			caption='Loading employees'
			columns={view === 'members' ? EMPLOYEE_COLUMNS() : INVITATION_COLUMNS}
			data={[]}
			getRowKey={row => row.id}
			isLoading
		/>
	)
}
