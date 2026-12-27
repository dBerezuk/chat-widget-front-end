'use client'

import { useFormContext } from 'react-hook-form'

import { Field, Heading } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'

import {
	CONTENT_FIELD_HEIGHTS,
	CONTENT_FIELDS,
	CONTENT_PANEL_HEADING,
	CONTENT_PANEL_HINT
} from './content-panel.data'

export function ContentPanel() {
	const {
		register,
		formState: { errors }
	} = useFormContext<TWidgetCustomizerForm>()

	return (
		<div className='space-y-5'>
			<Heading {...CONTENT_PANEL_HEADING} className='mb-6' />
			{CONTENT_FIELDS.map(({ name, ...props }) => (
				<Field
					key={name}
					{...register(`settings.${name}`)}
					{...props}
					error={errors.settings?.[name]?.message}
					className={CONTENT_FIELD_HEIGHTS[props.type]}
				/>
			))}
			<p className='text-xs leading-5 text-text-muted'>{CONTENT_PANEL_HINT}</p>
		</div>
	)
}
