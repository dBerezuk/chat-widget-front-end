'use client'

import { type ComponentPropsWithRef, useId } from 'react'

import { cn } from '@/utils'

import { ErrorMessage } from '../error-message'

import type { TFieldProps } from './field.types'
import { FieldChoiceCard } from './FieldChoiceCard'
import { FieldInput } from './FieldInput'
import { FieldLabel } from './FieldLabel'

const FIELD_VARIANTS = {
	default:
		'min-h-11 rounded-lg border border-border bg-surface px-3 py-2.5 shadow-xs transition-colors focus:border-focus focus:ring-2 focus:ring-focus/15 disabled:bg-surface-hover motion-reduce:transition-none',
	plain: 'bg-transparent'
}

export function Field({
	label,
	variant = 'default',
	choiceSize = 'md',
	error,
	labelAction,
	wrapperClassName,
	className,
	id,
	type,
	...props
}: TFieldProps) {
	const generatedId = useId()

	const inputId = id ?? generatedId
	const errorId = `${inputId}-error`
	const isChoice = type === 'checkbox' || type === 'radio'
	const isChoiceCard = isChoice && variant === 'card'

	const describedBy = [props['aria-describedby'], error && errorId]
		.filter(Boolean)
		.join(' ')

	const controlProps = {
		id: inputId,
		'aria-invalid': error ? true : props['aria-invalid'],
		'aria-describedby': describedBy || undefined,
		className: cn(
			'text-sm text-text-primary outline-none placeholder:text-text-muted/75 disabled:cursor-not-allowed disabled:text-text-muted',
			!isChoice && [
				'block w-full',
				FIELD_VARIANTS[variant === 'card' ? 'default' : variant]
			],
			isChoice &&
				'peer size-5 shrink-0 cursor-pointer appearance-none rounded-md border border-border-strong/60 bg-surface shadow-xs transition-colors checked:border-primary/50 checked:bg-primary-soft hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-focus/25 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50 motion-reduce:transition-none',
			isChoice && choiceSize === 'sm' && 'size-4 rounded',
			type === 'textarea' && 'min-h-28 resize-y',
			error && 'border-danger focus:border-danger focus:ring-danger/15',
			className
		)
	}

	const control =
		type === 'textarea' ? (
			<textarea
				{...(props as ComponentPropsWithRef<'textarea'>)}
				{...controlProps}
			/>
		) : (
			<FieldInput
				{...(props as ComponentPropsWithRef<'input'>)}
				{...controlProps}
				type={type}
				isChoice={isChoice}
				choiceSize={choiceSize}
			/>
		)

	return (
		<div className={cn('space-y-1.5', wrapperClassName)}>
			{isChoiceCard ? (
				<FieldChoiceCard label={label}>{control}</FieldChoiceCard>
			) : (
				<>
					<FieldLabel
						label={label}
						labelAction={labelAction}
						htmlFor={inputId}
					/>
					{control}
				</>
			)}

			<ErrorMessage id={errorId} message={error} />
		</div>
	)
}
