import type { Metadata } from 'next'

import { EmployeePage } from './EmployeePage'

export const metadata: Metadata = { title: 'Employees' }

export default function WorkspaceEmployeesPage() {
	return <EmployeePage />
}
