import type { ComponentPropsWithRef, ReactNode } from 'react'

interface IFieldProps {
	label?: string
	variant?: 'default' | 'plain' | 'card'
	choiceSize?: 'sm' | 'md'
	error?: string
	labelAction?: ReactNode
	wrapperClassName?: string
}

export type TFieldProps = IFieldProps &
	(
		| ComponentPropsWithRef<'input'>
		| (ComponentPropsWithRef<'textarea'> & { type: 'textarea' })
	)
