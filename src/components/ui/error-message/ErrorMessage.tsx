import type { ComponentProps } from 'react'

import { cn } from '@/utils'

interface IErrorMessageProps extends Omit<ComponentProps<'p'>, 'children'> {
	message?: string | null
}

export function ErrorMessage({
	message,
	className,
	...props
}: IErrorMessageProps) {
	return (
		message && (
			<p
				{...props}
				role='alert'
				className={cn('text-xs text-danger', className)}
			>
				{message}
			</p>
		)
	)
}
