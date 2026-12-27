import type { InputHTMLAttributes } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'

import type { TAuthMode, TResetPasswordRequest } from '@/types'

import type { TAuthFormValues } from './auth.schema'

export interface IAuthProps {
	mode: TAuthMode
	token?: TResetPasswordRequest['token']
	invitationToken?: string
}

export type TAuthFieldName = Exclude<keyof TAuthFormValues, 'token'>

export interface IAuthField extends Pick<
	InputHTMLAttributes<HTMLInputElement>,
	'type' | 'autoComplete' | 'placeholder'
> {
	label: string
}

export interface IAuthContent {
	title: string
	description: string
	buttonText: string
	fields: TAuthFieldName[]
	footerText: string
	footerLabel: string
	footerHref: string
	successMessage?: string
}

export type TAuthHeaderProps = Pick<IAuthContent, 'title' | 'description'>

export interface IAuthFieldsProps {
	invitationToken?: string
	mode: TAuthMode
	register: UseFormRegister<TAuthFormValues>
	errors: FieldErrors<TAuthFormValues>
	isPending: boolean
}
