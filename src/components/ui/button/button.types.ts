import type Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

interface IButtonBaseProps {
	children: ReactNode
	className?: string
	variant?:
		'primary' | 'secondary' | 'secondary-circle' | 'menu' | 'danger' | 'ghost'
	size?: 'sm' | 'md'
	isActive?: boolean
	isLoading?: boolean
	disabled?: boolean
}

type TNativeButtonProps = IButtonBaseProps &
	Omit<ComponentProps<'button'>, keyof IButtonBaseProps> & {
		href?: never
	}

type TButtonLinkProps = IButtonBaseProps &
	Omit<ComponentProps<typeof Link>, keyof IButtonBaseProps>

export type TButtonProps = TNativeButtonProps | TButtonLinkProps
