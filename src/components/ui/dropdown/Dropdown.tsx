'use client'

import { ChevronDown } from 'lucide-react'
import { useId } from 'react'

import { cn } from '@/utils'

import { Button } from '../button'

import type { IDropdownProps } from './dropdown.types'
import { DropdownMenu } from './DropdownMenu'
import { useDropdown } from './hooks'

export function Dropdown<T extends string>({
	value,
	options,
	onChange,
	label,
	placeholder = 'Select an option',
	disabled = false,
	isLoading = false,
	variant = 'default',
	triggerClassName,
	className,
	pagination
}: IDropdownProps<T>) {
	const isMini = variant === 'mini'
	const isDisabled = disabled || isLoading

	const { ref, triggerRef, menuRef, isShow, onToggle, onSelect } = useDropdown(
		onChange,
		isMini
	)

	const id = useId()
	const selected = options.find(option => option.value === value)
	const Icon = selected?.icon

	return (
		<div
			ref={ref}
			className={cn(
				'relative',
				isMini ? 'inline-flex w-fit' : 'w-full sm:w-auto',
				className
			)}
		>
			<Button
				ref={triggerRef}
				variant='secondary'
				id={`${id}-trigger`}
				aria-label={`${label}: ${selected?.label ?? placeholder}`}
				disabled={isDisabled}
				isLoading={isLoading}
				aria-haspopup='menu'
				aria-expanded={isShow && !isDisabled}
				aria-controls={id}
				onClick={onToggle}
				className={cn(
					isMini
						? 'min-h-0 rounded-full border-0 bg-surface-hover px-2.5 py-1 text-xs whitespace-nowrap text-text-secondary hover:bg-border/60 gap-1.5'
						: 'min-w-52 w-full justify-between gap-3 bg-surface shadow-xs lg:min-h-9 lg:py-1.5',
					triggerClassName
				)}
			>
				<span className='flex min-w-0 items-center gap-2.5'>
					{Icon && (
						<Icon
							className='size-4 text-text-muted'
							strokeWidth={1.7}
							aria-hidden='true'
						/>
					)}
					<span className='truncate'>{selected?.label ?? placeholder}</span>
				</span>

				<ChevronDown
					className={cn(
						'shrink-0 transition-transform motion-reduce:transition-none',
						isMini ? 'size-3' : 'size-4 text-text-muted',
						isShow && 'rotate-180'
					)}
					aria-hidden='true'
				/>
			</Button>

			<DropdownMenu
				ref={menuRef}
				id={id}
				value={value}
				options={options}
				isOpen={isShow && !isDisabled}
				isMini={isMini}
				onSelect={onSelect}
				pagination={pagination}
			/>
		</div>
	)
}
