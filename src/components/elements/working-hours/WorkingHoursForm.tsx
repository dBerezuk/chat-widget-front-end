'use client'

import type { FormEventHandler } from 'react'
import type { Control, FieldErrors } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Button, TimePicker } from '@/components/ui'
import type { TWorkingHoursForm } from '@/schemas'

import { DaysOffPicker } from './DaysOffPicker'

interface IWorkingHoursFormProps {
	control: Control<TWorkingHoursForm>
	errors: FieldErrors<TWorkingHoursForm>
	isDirty: boolean
	isPending: boolean
	onSubmit: FormEventHandler<HTMLFormElement>
	description: string
}

export function WorkingHoursForm({
	control,
	errors,
	isDirty,
	isPending,
	onSubmit,
	description
}: IWorkingHoursFormProps) {
	return (
		<form
			onSubmit={onSubmit}
			noValidate
			aria-busy={isPending}
			className='space-y-6'
		>
			<div className='max-w-2xl space-y-6'>
				<div>
					<div className='grid gap-4 sm:grid-cols-2'>
						<Controller
							name='startTime'
							control={control}
							render={({ field }) => (
								<TimePicker
									label='Start time'
									value={field.value}
									onChange={field.onChange}
									disabled={isPending}
									error={errors.startTime?.message}
								/>
							)}
						/>
						<Controller
							name='endTime'
							control={control}
							render={({ field }) => (
								<TimePicker
									label='End time'
									value={field.value}
									onChange={field.onChange}
									disabled={isPending}
									error={errors.endTime?.message}
								/>
							)}
						/>
					</div>
					<p className='mt-2 text-xs text-text-muted'>
						24-hour format. These hours apply to all working days.
					</p>
				</div>
				<Controller
					name='daysOff'
					control={control}
					render={({ field }) => (
						<DaysOffPicker
							value={field.value}
							onChange={field.onChange}
							disabled={isPending}
							error={errors.daysOff?.message}
							description={description}
						/>
					)}
				/>
			</div>
			<div className='border-t border-border pt-6'>
				<Button type='submit' disabled={!isDirty} isLoading={isPending}>
					Save changes
				</Button>
			</div>
		</form>
	)
}
