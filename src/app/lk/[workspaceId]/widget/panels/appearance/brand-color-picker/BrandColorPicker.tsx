import { Check } from 'lucide-react'
import { useController, useFormContext } from 'react-hook-form'

import { getWidgetTextColor } from '@/components/elements/chat-widget'
import { ColorPicker, Field, Heading } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'
import { cn, getValidHexColor } from '@/utils'

import { WIDGET_COLORS } from './brand-color-picker.data'

export function BrandColorPicker() {
	const { control } = useFormContext<TWidgetCustomizerForm>()

	const {
		field: { ref, value, onChange, onBlur, name },
		fieldState: { error }
	} = useController({
		control,
		name: 'settings.primaryColor'
	})

	const validColor = getValidHexColor(value)

	return (
		<div>
			<Heading title='Brand color' variant='caption' as='h3' />
			<ul
				className='mb-3 flex list-none flex-wrap gap-2'
				aria-label='Preset brand colors'
			>
				{WIDGET_COLORS.map(color => (
					<li key={color} className='flex shrink-0'>
						<button
							type='button'
							aria-label={`Use ${color}`}
							aria-pressed={value.toLowerCase() === color}
							onClick={() => onChange(color)}
							style={{
								backgroundColor: color,
								color: getWidgetTextColor(color)
							}}
							className={cn(
								'flex size-9 cursor-pointer items-center justify-center rounded-xl outline-none ring-offset-2 ring-offset-surface transition-transform focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed motion-reduce:transition-none',
								value.toLowerCase() === color && 'ring-2 ring-border-strong'
							)}
						>
							{value.toLowerCase() === color && (
								<Check className='size-4' strokeWidth={2} aria-hidden='true' />
							)}
						</button>
					</li>
				))}
			</ul>
			<div className='flex items-start gap-3'>
				<ColorPicker
					value={validColor}
					onChange={onChange}
					label='Choose a custom brand color'
				/>
				<Field
					ref={ref}
					value={value}
					onChange={onChange}
					onBlur={onBlur}
					name={name}
					aria-label='Brand color hex value'
					placeholder='#0068D9'
					maxLength={7}
					error={error?.message}
					wrapperClassName='min-w-0 flex-1'
					className='font-mono uppercase'
				/>
			</div>
		</div>
	)
}
