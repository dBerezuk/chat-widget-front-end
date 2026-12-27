import { useEffect, useId, useRef } from 'react'

interface ITimePickerColumnProps {
	label: string
	isOpen: boolean
	options: string[]
	value: string
	onChange: (value: string) => void
	autoFocus?: boolean
}

export function TimePickerColumn({
	label,
	isOpen,
	options,
	value,
	onChange,
	autoFocus
}: ITimePickerColumnProps) {
	const name = useId()
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!isOpen) return

		const input = ref.current?.querySelector<HTMLInputElement>('input:checked')
		const selected = input?.parentElement

		if (ref.current && selected) {
			ref.current.scrollTop =
				selected.offsetTop -
				(ref.current.clientHeight - selected.clientHeight) / 2
		}

		if (autoFocus) input?.focus({ preventScroll: true })
	}, [value, isOpen, autoFocus])

	return (
		<fieldset className='min-w-0'>
			<legend className='mb-2 w-full text-center text-[11px] leading-4 text-text-muted'>
				{label}
			</legend>
			<div
				ref={ref}
				className='relative h-44 space-y-0.5 overflow-y-auto overscroll-contain rounded-lg bg-background/70 p-1'
			>
				{options.map(option => (
					<label key={option} className='relative block cursor-pointer'>
						<input
							type='radio'
							name={name}
							value={option}
							checked={option === value}
							onChange={() => onChange(option)}
							className='peer sr-only'
						/>
						<span className='flex h-9 items-center justify-center rounded-md text-sm text-text-secondary tabular-nums peer-checked:bg-primary-soft peer-checked:font-semibold peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-focus/40 peer-focus-visible:ring-inset hover:bg-surface-hover'>
							{option}
						</span>
					</label>
				))}
			</div>
		</fieldset>
	)
}
