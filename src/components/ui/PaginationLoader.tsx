import { LoaderCircle } from 'lucide-react'
import type { ComponentProps } from 'react'

import { cn } from '@/utils'

interface IPaginationLoaderProps extends ComponentProps<'div'> {
	isLoading: boolean
}

export function PaginationLoader({
	isLoading,
	className,
	...props
}: IPaginationLoaderProps) {
	return (
		<div
			{...props}
			role={isLoading ? 'status' : undefined}
			aria-label={isLoading ? 'Loading more' : undefined}
			aria-hidden={!isLoading}
			className={cn(
				'flex h-6 shrink-0 items-center justify-center text-text-muted',
				className
			)}
		>
			{isLoading && (
				<LoaderCircle
					className='size-4 animate-spin motion-reduce:animate-none'
					aria-hidden='true'
				/>
			)}
		</div>
	)
}
