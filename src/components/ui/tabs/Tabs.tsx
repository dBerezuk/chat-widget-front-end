'use client'

import { useId, useRef } from 'react'

import { useKeyboard } from '@/hooks'
import { cn } from '@/utils'

import { Button } from '../button'

import type { ITabsProps } from './tabs.types'

export function Tabs<T extends string>({
	items,
	value,
	onChange,
	label,
	listClassName,
	panelClassName,
	children
}: ITabsProps<T>) {
	const id = useId()
	const ref = useRef<HTMLUListElement>(null)
	const current = items.findIndex(tab => tab.value === value)

	const onSelectTab = (index: number) => {
		const next = (index + items.length) % items.length

		onChange(items[next].value)

		ref.current
			?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
			[next]?.focus()
	}

	useKeyboard(
		{
			ArrowLeft: () => onSelectTab(current - 1),
			ArrowRight: () => onSelectTab(current + 1),
			Home: () => onSelectTab(0),
			End: () => onSelectTab(items.length - 1)
		},
		ref,
		!!items.length
	)

	return (
		<>
			<ul
				ref={ref}
				role='tablist'
				aria-label={label}
				className={cn(
					'grid auto-cols-fr grid-flow-col list-none gap-1 rounded-xl bg-background p-1',
					listClassName
				)}
			>
				{items.map(({ value: tab, label, icon: Icon }) => (
					<li key={tab} role='presentation' className='flex min-w-0'>
						<Button
							role='tab'
							id={`${id}-${tab}`}
							aria-selected={value === tab}
							aria-controls={`${id}-panel`}
							tabIndex={value === tab ? 0 : -1}
							variant='menu'
							onClick={() => onChange(tab)}
							className={cn(
								'min-w-0 justify-center gap-1 px-1 text-xs font-medium',
								value === tab && 'bg-surface text-text-primary shadow-xs'
							)}
						>
							{Icon && (
								<Icon
									className='size-3.5 shrink-0'
									strokeWidth={1.7}
									aria-hidden='true'
								/>
							)}
							<span className='truncate'>{label}</span>
						</Button>
					</li>
				))}
			</ul>
			<div
				id={`${id}-panel`}
				role='tabpanel'
				aria-labelledby={`${id}-${value}`}
				tabIndex={0}
				className={cn('mt-6 outline-none', panelClassName)}
			>
				{children}
			</div>
		</>
	)
}
