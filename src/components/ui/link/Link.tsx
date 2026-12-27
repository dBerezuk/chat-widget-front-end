import NextLink from 'next/link'
import type { ComponentProps } from 'react'

import { cn } from '@/utils'

type TLinkProps = ComponentProps<typeof NextLink>

export function Link({ children, className, ...props }: TLinkProps) {
	return (
		<NextLink
			{...props}
			className={cn(
				'inline-flex cursor-pointer items-center gap-1.5 font-medium text-primary transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none',
				className
			)}
		>
			{children}
		</NextLink>
	)
}
