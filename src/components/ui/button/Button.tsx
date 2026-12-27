'use client'

import { LoaderCircle } from 'lucide-react'
import Link from 'next/link'

import { cn } from '@/utils'

import type { TButtonProps } from './button.types'

const BUTTON_VARIANTS: Record<NonNullable<TButtonProps['variant']>, string> = {
	danger: 'border-danger/15 bg-danger-soft text-danger hover:bg-danger/10',
	primary:
		'border-transparent bg-text-primary text-text-inverse hover:bg-text-secondary',
	secondary:
		'border-border bg-surface text-text-primary hover:bg-surface-hover',
	ghost:
		'border-transparent bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary',
	'secondary-circle':
		'size-10 min-h-10 rounded-full border-transparent bg-surface/75 p-0 text-text-secondary shadow-sm shadow-text-primary/5 ring-1 ring-surface/80 hover:bg-surface hover:text-text-primary',
	menu: 'flex w-full justify-start gap-2.5 border-0 px-3 py-2 text-left font-normal whitespace-nowrap text-text-secondary hover:bg-surface-hover focus-visible:bg-surface-hover lg:min-h-9 lg:py-1.5'
}

export function Button({
	children,
	className,
	variant = 'primary',
	size = 'md',
	isActive = false,
	isLoading = false,
	disabled = false,
	...props
}: TButtonProps) {
	const isDisabled = disabled || isLoading
	const styles = cn(
		'relative inline-flex cursor-pointer items-center justify-center rounded-lg border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 motion-reduce:transition-none',
		size === 'sm'
			? 'min-h-7 gap-1.5 px-2 py-1 text-xs'
			: 'min-h-11 gap-2 px-4 py-2.5 text-sm',
		BUTTON_VARIANTS[variant],
		isActive && 'bg-primary-soft! text-primary!',
		isDisabled && 'pointer-events-none cursor-not-allowed opacity-60',
		className
	)
	const content = (
		<>
			{isLoading && (
				<LoaderCircle
					className='absolute top-1/2 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 animate-spin motion-reduce:animate-none'
					aria-hidden='true'
				/>
			)}
			<span
				style={{ justifyContent: 'inherit', gap: 'inherit' }}
				className={cn(
					'inline-flex min-w-0 flex-1 items-center',
					isLoading && 'opacity-0'
				)}
			>
				{children}
			</span>
		</>
	)

	return props.href !== undefined ? (
		<Link
			{...props}
			className={styles}
			aria-disabled={isDisabled || undefined}
			aria-busy={isLoading || undefined}
			tabIndex={isDisabled ? -1 : props.tabIndex}
			onClick={isDisabled ? event => event.preventDefault() : props.onClick}
		>
			{content}
		</Link>
	) : (
		<button
			{...props}
			type={props.type ?? 'button'}
			className={styles}
			disabled={isDisabled}
			aria-busy={isLoading || undefined}
		>
			{content}
		</button>
	)
}
