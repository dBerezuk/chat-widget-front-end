'use client'

import { use } from 'react'
import { browser } from 'react-dom'

import {
	WorkingHoursForm,
	WorkingHoursSkeleton
} from '@/components/elements/working-hours'
import { StatusBanner } from '@/components/ui'

import { useWorkingHours } from './useWorkingHours'

export function WorkspaceWorkingHoursForm() {
	use(browser())
	const { workspace, isLoading, error, ...form } = useWorkingHours()

	return isLoading ? (
		<WorkingHoursSkeleton />
	) : error ? (
		<StatusBanner error={error} />
	) : (
		workspace && (
			<WorkingHoursForm
				{...form}
				description='Select the days when your team is off. Leave all unchecked to work every day.'
			/>
		)
	)
}
