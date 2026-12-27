import { Field } from '../../field'
import type { IColorRgb } from '../color-picker.types'

interface IColorRgbFieldsProps {
	value: IColorRgb
	onChange: (channel: keyof IColorRgb, value: number) => void
}

export function ColorRgbFields({ value, onChange }: IColorRgbFieldsProps) {
	return (
		<div className='grid grid-cols-3 gap-2'>
			{(['r', 'g', 'b'] as const).map(channel => (
				<Field
					key={channel}
					label={channel.toUpperCase()}
					aria-label={{ r: 'Red', g: 'Green', b: 'Blue' }[channel]}
					type='number'
					min={0}
					max={255}
					step={1}
					value={value[channel]}
					onChange={event => onChange(channel, event.target.valueAsNumber)}
					className='min-h-9 px-2 py-1.5 text-xs tabular-nums'
				/>
			))}
		</div>
	)
}
