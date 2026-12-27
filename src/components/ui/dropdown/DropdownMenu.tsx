import type { RefObject } from 'react'

import { useInfiniteScroll } from '@/hooks'
import { cn } from '@/utils'

import { PaginationLoader } from '../PaginationLoader'

import type { IDropdownOption, IDropdownPagination } from './dropdown.types'
import { DropdownItem } from './DropdownItem'

interface IDropdownMenuProps<T extends string> {
	ref: RefObject<HTMLUListElement | null>
	id: string
	value: T
	options: IDropdownOption<T>[]
	isOpen: boolean
	isMini: boolean
	onSelect: (value: T) => void
	pagination?: IDropdownPagination
}

export function DropdownMenu<T extends string>({
	ref,
	id,
	value,
	options,
	isOpen,
	isMini,
	onSelect,
	pagination
}: IDropdownMenuProps<T>) {
	const loadMoreRef = useInfiniteScroll({
		rootRef: ref,
		isEnabled: isOpen && !!pagination?.hasMore && !pagination.isLoadingMore,
		onLoadMore: () => pagination?.onLoadMore()
	})

	return (
		<ul
			ref={ref}
			id={id}
			role='menu'
			data-open={isOpen}
			inert={!isOpen}
			aria-hidden={!isOpen}
			aria-labelledby={`${id}-trigger`}
			className={cn(
				'dropdown-transition z-40 max-h-64 space-y-1 overflow-y-auto rounded-xl border border-border bg-surface shadow-lg shadow-text-primary/[0.08]',
				isMini
					? 'fixed w-32 p-1'
					: 'absolute top-full right-0 mt-2 min-w-full max-w-full p-2'
			)}
		>
			{options.map(option => (
				<li key={option.value} role='none'>
					<DropdownItem
						option={option}
						isSelected={option.value === value}
						isMini={isMini}
						onSelect={onSelect}
					/>
				</li>
			))}
			{pagination?.hasMore && (
				<li role='none'>
					<PaginationLoader
						ref={loadMoreRef}
						isLoading={pagination.isLoadingMore}
					/>
				</li>
			)}
		</ul>
	)
}
