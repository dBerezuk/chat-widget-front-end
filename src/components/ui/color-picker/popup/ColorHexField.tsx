import { useRef, useState } from 'react'

import { useKeyboard } from '@/hooks'
import { isHexColor } from '@/utils'

import { Field } from '../../field'

interface IColorHexFieldProps {
	value: string
	onChange: (value: string) => void
}

export function ColorHexField({ value, onChange }: IColorHexFieldProps) {
	const ref = useRef<HTMLInputElement>(null)
	const [draft, setDraft] = useState('')
	const [isEditing, setIsEditing] = useState(false)

	useKeyboard({ Enter: () => ref.current?.blur() }, ref)

	return (
		<Field
			ref={ref}
			label='HEX'
			value={isEditing ? draft : value.toUpperCase()}
			maxLength={7}
			onFocus={() => {
				setDraft(value.toUpperCase())
				setIsEditing(true)
			}}
			onChange={event => {
				const input = event.target.value
				setDraft(input)
				const hex = input.startsWith('#') ? input : `#${input}`
				if (isHexColor(hex)) onChange(hex)
			}}
			onBlur={() => setIsEditing(false)}
			className='min-h-9 px-2 py-1.5 font-mono text-xs uppercase'
		/>
	)
}
