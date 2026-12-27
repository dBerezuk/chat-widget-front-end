'use client'

import { use, useId } from 'react'
import { browser } from 'react-dom'

import { Button, ErrorMessage, Field, Heading } from '@/components/ui'

import { CHAT_LANGUAGES } from './language.data'
import { LanguageSettingsSkeleton } from './LanguageSettingsSkeleton'
import { useLanguageSettings } from './useLanguageSettings'

export function LanguageSettingsForm() {
	use(browser())
	const headingId = useId()

	const { user, register, errors, isDirty, isLoading, isPending, onSubmit } =
		useLanguageSettings()

	return isLoading ? (
		<LanguageSettingsSkeleton />
	) : (
		user && (
			<form
				onSubmit={onSubmit}
				noValidate
				aria-busy={isPending}
				className='space-y-6'
			>
				<div className='max-w-md'>
					<fieldset disabled={isPending} aria-labelledby={headingId}>
						<Heading
							title='Chat language'
							titleId={headingId}
							variant='caption'
							as='h3'
						/>
						<div className='space-y-3'>
							{CHAT_LANGUAGES.map(language => (
								<label
									key={language.value}
									className='flex cursor-pointer items-center gap-3 rounded-xl border border-border px-4 py-3 transition-colors has-checked:border-primary/50 has-checked:bg-primary-soft/50 has-disabled:cursor-not-allowed hover:border-border-strong motion-reduce:transition-none'
								>
									<Field
										{...register('chatLanguage')}
										type='radio'
										value={language.value}
										wrapperClassName='flex shrink-0'
										aria-invalid={!!errors.chatLanguage}
									/>
									<span className='flex-1 text-sm font-medium'>
										{language.label}
									</span>
									<span aria-hidden='true' className='text-xs text-text-muted'>
										{language.value}
									</span>
								</label>
							))}
						</div>
						<ErrorMessage
							message={errors.chatLanguage?.message}
							className='mt-2'
						/>
					</fieldset>
				</div>

				<div className='border-t border-border pt-6'>
					<Button type='submit' disabled={!isDirty} isLoading={isPending}>
						Save changes
					</Button>
				</div>
			</form>
		)
	)
}
