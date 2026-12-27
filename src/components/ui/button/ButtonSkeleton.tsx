import { cn } from '@/utils'

import { Skeleton } from '../skeleton'

import type { TButtonProps } from './button.types'

export function ButtonSkeleton({
	children,
	className,
	size = 'md'
}: Pick<TButtonProps, 'children' | 'className' | 'size'>) {
	return (
		<Skeleton
			className={cn(
				'inline-flex w-auto items-center justify-center rounded-lg border border-transparent font-medium',
				size === 'sm' ? 'h-7 px-2 py-1 text-xs' : 'h-11 px-4 py-2.5 text-sm',
				className
			)}
		>
			<span
				className={cn(
					'invisible inline-flex items-center',
					size === 'sm' ? 'gap-1.5' : 'gap-2'
				)}
			>
				{children}
			</span>
		</Skeleton>
	)
}
