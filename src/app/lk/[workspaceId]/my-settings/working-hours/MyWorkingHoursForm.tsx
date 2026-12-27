'use client'

import { use } from 'react'
import { browser } from 'react-dom'

import {
	WorkingHoursForm,
	WorkingHoursSkeleton
} from '@/components/elements/working-hours'
import { StatusBanner } from '@/components/ui'

import { useMyWorkingHours } from './useMyWorkingHours'

export function MyWorkingHoursForm() {
	use(browser())
	const { settings, isLoading, error, ...form } = useMyWorkingHours()

	return isLoading ? (
		<WorkingHoursSkeleton />
	) : error ? (
		<StatusBanner error={error} />
	) : (
		settings && (
			<WorkingHoursForm
				{...form}
				description='Select the days when you are off. Leave all unchecked to work every day.'
			/>
		)
	)
}
