'use client'

import { Suspense, useState } from 'react'

import { Dropdown, PageWrapper } from '@/components/ui'

import { EMPLOYEE_VIEWS } from './data'
import type { TEmployeesView } from './employees.types'
import { EmployeeTable } from './EmployeeTable'
import { EmployeeTableSkeleton } from './EmployeeTableSkeleton'
import { InviteEmployee } from './invite-employee'

export function EmployeePage() {
	const [view, setView] = useState<TEmployeesView>('members')

	return (
		<PageWrapper
			title='Employees'
			actions={
				<>
					<Dropdown
						value={view}
						options={EMPLOYEE_VIEWS}
						onChange={setView}
						label='Employees view'
					/>

					<InviteEmployee />
				</>
			}
		>
			<Suspense fallback={<EmployeeTableSkeleton view={view} />}>
				<EmployeeTable view={view} />
			</Suspense>
		</PageWrapper>
	)
}
