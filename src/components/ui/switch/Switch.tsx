import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/utils'

interface ISwitchProps extends Omit<ComponentProps<'input'>, 'type'> {
	checkedIcon?: ReactNode
	uncheckedIcon?: ReactNode
}

export function Switch({
	checkedIcon,
	uncheckedIcon,
	className,
	...props
}: ISwitchProps) {
	return (
		<label
			className={cn(
				'relative inline-flex shrink-0 cursor-pointer rounded-xl border border-border/70 bg-surface p-1.5 shadow-xs focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-2 focus-within:ring-offset-background has-disabled:cursor-not-allowed has-disabled:opacity-50',
				className
			)}
		>
			<input
				{...props}
				type='checkbox'
				role='switch'
				className='peer sr-only'
			/>

			<span
				aria-hidden='true'
				className='pointer-events-none absolute top-1.5 left-1.5 size-9 rounded-lg bg-primary-soft transition-transform peer-checked:translate-x-9 motion-reduce:transition-none'
			/>

			<span
				aria-hidden='true'
				className='pointer-events-none relative flex size-9 items-center justify-center text-primary peer-checked:text-text-muted'
			>
				{uncheckedIcon}
			</span>

			<span
				aria-hidden='true'
				className='pointer-events-none relative flex size-9 items-center justify-center text-text-muted peer-checked:text-primary'
			>
				{checkedIcon}
			</span>
		</label>
	)
}
