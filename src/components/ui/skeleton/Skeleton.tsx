import type { ComponentProps } from 'react'

import { cn } from '@/utils'

type TSkeletonProps = ComponentProps<'div'>

export function Skeleton({ className, ...props }: TSkeletonProps) {
	return (
		<div
			{...props}
			aria-hidden='true'
			className={cn(
				'h-4 w-full rounded-md bg-surface-hover motion-safe:animate-pulse',
				className
			)}
		/>
	)
}
