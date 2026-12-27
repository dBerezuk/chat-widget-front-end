import type { ComponentProps } from 'react'

import { cn, getFirstLetter } from '@/utils'

interface IAvatarProps extends Omit<ComponentProps<'span'>, 'children'> {
	name?: string
}

export function Avatar({ name, className, ...props }: IAvatarProps) {
	return (
		<span
			aria-hidden='true'
			{...props}
			className={cn(
				'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary',
				className
			)}
		>
			{getFirstLetter(name)}
		</span>
	)
}
