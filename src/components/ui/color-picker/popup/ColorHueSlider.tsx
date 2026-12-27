import type { CSSProperties } from 'react'

interface IColorHueSliderProps {
	value: number
	onChange: (value: number) => void
}

export function ColorHueSlider({ value, onChange }: IColorHueSliderProps) {
	return (
		<div className='my-4 px-1'>
			<input
				type='range'
				min={0}
				max={360}
				step={1}
				value={value}
				onChange={event => onChange(event.target.valueAsNumber)}
				aria-label='Hue'
				aria-valuetext={`${Math.round(value)} degrees`}
				className='color-hue-slider block w-full outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface'
				style={
					{ '--color-hue-thumb': `hsl(${value} 100% 50%)` } as CSSProperties
				}
			/>
		</div>
	)
}
