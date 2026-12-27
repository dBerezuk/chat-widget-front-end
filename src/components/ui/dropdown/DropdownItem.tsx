import { Check } from 'lucide-react'

import { Button } from '../button'

import type { IDropdownOption } from './dropdown.types'

interface IDropdownItemProps<T extends string> {
	option: IDropdownOption<T>
	isSelected: boolean
	isMini?: boolean
	onSelect: (value: T) => void
}

export function DropdownItem<T extends string>({
	option: { value, label, icon: Icon },
	isSelected,
	isMini,
	onSelect
}: IDropdownItemProps<T>) {
	return (
		<Button
			variant='menu'
			isActive={isSelected}
			className={
				isMini
					? 'min-h-8 gap-1.5 px-2 py-1 text-xs lg:min-h-8 lg:py-1'
					: undefined
			}
			role='menuitemradio'
			aria-checked={isSelected}
			onClick={() => onSelect(value)}
		>
			{Icon && (
				<Icon
					className='size-4 shrink-0'
					strokeWidth={1.7}
					aria-hidden='true'
				/>
			)}
			<span className='min-w-0 flex-1 truncate'>{label}</span>
			{isSelected && <Check className='size-4 shrink-0' aria-hidden='true' />}
		</Button>
	)
}
