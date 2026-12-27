import { Field, Link } from '@/components/ui'
import { AUTH_CONFIG, AUTH_FIELDS } from '@/config/auth.config'
import { PAGES } from '@/config/pages.config'

import type { IAuthFieldsProps } from './auth.types'

export function AuthFields({
	invitationToken,
	mode,
	register,
	errors,
	isPending
}: IAuthFieldsProps) {
	return (
		<div className='grid grid-cols-2 gap-3'>
			{AUTH_CONFIG[mode].fields.map(name => {
				const field = AUTH_FIELDS[name]

				const isNewPassword = name === 'password' && mode !== 'login'

				return (
					<Field
						key={name}
						{...field}
						{...register(name)}
						aria-required='true'
						disabled={isPending}
						error={errors[name]?.message}
						wrapperClassName={
							name === 'firstName' || name === 'lastName'
								? undefined
								: 'col-span-2'
						}
						autoComplete={isNewPassword ? 'new-password' : field.autoComplete}
						autoCapitalize={name === 'email' ? 'none' : undefined}
						spellCheck={name === 'email' ? false : undefined}
						labelAction={
							mode === 'login' &&
							name === 'password' && (
								<Link
									href={PAGES.withInvitation(
										PAGES.forgotPassword,
										invitationToken
									)}
									className='text-xs'
								>
									Forgot password?
								</Link>
							)
						}
					/>
				)
			})}
		</div>
	)
}
