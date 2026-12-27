import { Heading } from '../heading'

import type { TFieldProps } from './field.types'

interface IFieldLabelProps extends Pick<TFieldProps, 'label' | 'labelAction'> {
	htmlFor: string
}

export function FieldLabel({ label, labelAction, htmlFor }: IFieldLabelProps) {
	return (
		(label || labelAction) && (
			<div className='flex items-center justify-between gap-3'>
				{label && (
					<Heading
						title={label}
						variant='caption'
						className='mb-0'
						as='label'
						htmlFor={htmlFor}
					/>
				)}
				{labelAction}
			</div>
		)
	)
}
