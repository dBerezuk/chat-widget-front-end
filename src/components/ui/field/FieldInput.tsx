import { Check } from 'lucide-react'
import type { ComponentPropsWithRef } from 'react'

import { cn } from '@/utils'

import type { TFieldProps } from './field.types'

interface IFieldInputProps extends ComponentPropsWithRef<'input'> {
	isChoice: boolean
	choiceSize: TFieldProps['choiceSize']
}

export function FieldInput({
	isChoice,
	choiceSize,
	...props
}: IFieldInputProps) {
	return (
		<span
			className={
				isChoice
					? cn(
							'relative inline-flex shrink-0 items-center justify-center align-middle',
							choiceSize === 'sm' ? 'size-4' : 'size-5'
						)
					: 'block'
			}
		>
			<input {...props} />
			{isChoice && (
				<Check
					aria-hidden='true'
					className={cn(
						'pointer-events-none absolute text-primary opacity-0 transition-opacity duration-150 peer-checked:opacity-100 motion-reduce:transition-none',
						choiceSize === 'sm' ? 'size-3' : 'size-4'
					)}
					strokeWidth={2}
				/>
			)}
		</span>
	)
}
