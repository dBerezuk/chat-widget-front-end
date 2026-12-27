import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'

import { Button, DatePicker } from '@/components/ui'
import type { TReportDateRange } from '@/types'

import { reportRangeSchema } from './report-range.schema'

interface IReportFiltersProps {
	range: TReportDateRange
	onApply: (range: TReportDateRange) => void
}

export function ReportFilters({ range, onApply }: IReportFiltersProps) {
	const form = useForm<TReportDateRange>({
		resolver: zodResolver(reportRangeSchema),
		defaultValues: range,
		mode: 'onChange'
	})

	const {
		control,
		formState: { isDirty, isValid },
		handleSubmit,
		reset
	} = form

	const onSubmit = handleSubmit(values => {
		onApply(values)
		reset(values)
	})

	return (
		<form
			onSubmit={onSubmit}
			noValidate
			className='grid grid-cols-2 items-start gap-2 sm:flex sm:items-start'
		>
			<Controller
				control={control}
				name='from'
				rules={{ deps: ['to'] }}
				render={({ field, fieldState }) => (
					<DatePicker
						{...field}
						label='From (UTC)'
						error={fieldState.error?.message}
						className='min-w-0 sm:w-40'
					/>
				)}
			/>
			<Controller
				control={control}
				name='to'
				render={({ field, fieldState }) => (
					<DatePicker
						{...field}
						label='To (UTC)'
						error={fieldState.error?.message}
						className='min-w-0 sm:w-40'
					/>
				)}
			/>
			<Button
				type='submit'
				disabled={!isDirty || !isValid}
				className='col-span-2 sm:mt-[22px]'
			>
				Apply
			</Button>
		</form>
	)
}
