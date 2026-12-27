import type { ComponentProps } from 'react'

import { cn } from '@/utils'

interface IHeadingProps extends Omit<ComponentProps<'div'>, 'children'> {
	title: string
	description?: string
	titleId?: string
	htmlFor?: string
	variant?: 'page' | 'section' | 'label' | 'caption'
	as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label'
}

const HEADING_VARIANTS: Record<
	NonNullable<IHeadingProps['variant']>,
	string
> = {
	page: 'text-xl font-semibold tracking-tight',
	section: 'text-base font-medium',
	label: 'text-xs font-semibold tracking-wider text-text-muted uppercase',
	caption:
		'block text-[11px] leading-4 font-semibold tracking-wider text-text-secondary uppercase'
}

export function Heading({
	title,
	description,
	titleId,
	htmlFor,
	variant = 'section',
	as,
	className,
	...props
}: IHeadingProps) {
	const Tag = as ?? (variant === 'page' ? 'h1' : 'h2')

	return (
		<div
			{...props}
			className={cn('min-w-0', variant === 'caption' && 'mb-1.5', className)}
		>
			<Tag
				id={titleId}
				htmlFor={Tag === 'label' ? htmlFor : undefined}
				className={HEADING_VARIANTS[variant]}
			>
				{title}
			</Tag>

			{description && (
				<p
					className={cn(
						'text-sm text-text-secondary',
						variant === 'label' || variant === 'caption' ? 'mt-2' : 'mt-1'
					)}
				>
					{description}
				</p>
			)}
		</div>
	)
}
