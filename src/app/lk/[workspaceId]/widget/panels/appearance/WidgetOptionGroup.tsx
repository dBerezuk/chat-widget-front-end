import type { LucideIcon } from 'lucide-react'
import { useId } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { Field, Heading } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'

interface IWidgetOptionGroupProps {
	label: string
	name: `settings.${'theme' | 'position' | 'cornerStyle' | 'launcherIcon'}`
	options: { value: string; label: string; icon?: LucideIcon }[]
}

export function WidgetOptionGroup({
	label,
	name,
	options
}: IWidgetOptionGroupProps) {
	const id = useId()
	const { control } = useFormContext<TWidgetCustomizerForm>()
	const { field } = useController({ control, name })

	return (
		<fieldset aria-labelledby={id}>
			<Heading title={label} titleId={id} variant='caption' as='h3' />
			<div
				className={`grid gap-2 ${options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}
			>
				{options.map(({ value, label: optionLabel, icon: Icon }) => (
					<label
						key={value}
						className='flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-surface px-2 py-3 text-text-secondary transition-colors has-checked:border-primary/40 has-checked:bg-primary-soft/50 has-checked:text-primary has-disabled:cursor-not-allowed hover:border-border-strong motion-reduce:transition-none'
					>
						<Field
							type='radio'
							choiceSize='sm'
							name={name}
							value={value}
							checked={field.value === value}
							onChange={() => field.onChange(value)}
							wrapperClassName='flex'
							aria-label={optionLabel}
						/>
						{Icon && (
							<Icon
								className='size-4 shrink-0'
								strokeWidth={1.7}
								aria-hidden='true'
							/>
						)}
						<span aria-hidden='true' className='text-xs font-medium'>
							{optionLabel}
						</span>
					</label>
				))}
			</div>
		</fieldset>
	)
}
