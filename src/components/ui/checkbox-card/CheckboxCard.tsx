'use client'

import { type ComponentPropsWithRef, useId } from 'react'

import { cn } from '@/utils'

import { ErrorMessage } from '../error-message'
import { Field } from '../field'

interface ICheckboxCardProps extends Omit<
	ComponentPropsWithRef<'input'>,
	'type'
> {
	label: string
	description?: string
	error?: string
}

export function CheckboxCard({
	label,
	description,
	error,
	className,
	id,
	'aria-describedby': describedBy,
	...props
}: ICheckboxCardProps) {
	const generatedId = useId()
	const inputId = id ?? generatedId
	const descriptionId = `${inputId}-description`
	const errorId = `${inputId}-error`

	const ariaDescribedBy = [
		describedBy,
		description && descriptionId,
		error && errorId
	]
		.filter(Boolean)
		.join(' ')

	return (
		<div className={className}>
			<label
				className={cn(
					'flex cursor-pointer gap-3 rounded-xl border border-border has-disabled:cursor-not-allowed',
					description
						? 'items-start bg-background/60 p-4'
						: 'items-center p-3.5'
				)}
			>
				<Field
					{...props}
					id={inputId}
					type='checkbox'
					aria-label={label}
					aria-invalid={error ? true : props['aria-invalid']}
					aria-describedby={ariaDescribedBy || undefined}
					wrapperClassName={cn('flex shrink-0', description && 'mt-0.5')}
				/>
				<span className='min-w-0'>
					<span
						className={cn(
							'block text-sm',
							description ? 'font-medium' : 'text-text-secondary'
						)}
					>
						{label}
					</span>
					{description && (
						<span
							id={descriptionId}
							className='mt-1 block text-xs leading-5 text-text-secondary'
						>
							{description}
						</span>
					)}
				</span>
			</label>
			<ErrorMessage id={errorId} message={error} className='mt-1.5' />
		</div>
	)
}
