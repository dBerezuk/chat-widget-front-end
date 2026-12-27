import type { ComponentProps } from 'react'

import { cn } from '@/utils'

interface IBadgeProps extends ComponentProps<'span'> {
	variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const BADGE_VARIANTS: Record<NonNullable<IBadgeProps['variant']>, string> = {
	neutral: 'bg-surface-hover text-text-secondary',
	primary: 'bg-primary-soft text-primary',
	success: 'bg-success-soft text-success',
	warning: 'bg-warning-soft text-warning',
	danger: 'bg-danger-soft text-danger',
	info: 'bg-info-soft text-info'
}

export function Badge({
	variant = 'neutral',
	className,
	children,
	...props
}: IBadgeProps) {
	return (
		<span
			{...props}
			className={cn(
				'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap',
				BADGE_VARIANTS[variant],
				className
			)}
		>
			{children}
		</span>
	)
}
