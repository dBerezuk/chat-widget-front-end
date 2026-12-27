'use client'

import { Search as SearchIcon } from 'lucide-react'

import { Button, Field } from '@/components/ui'

import { useWorkspaceSearch } from './hooks'
import { SearchResults } from './results'

export function Search() {
	const {
		id,
		ref,
		inputRef,
		search,
		workspaces,
		isOpen,
		isLoading,
		isError,
		onOpen,
		onSearchChange,
		onSelect,
		onFocusOut,
		onSubmit
	} = useWorkspaceSearch()

	return (
		<div
			ref={ref}
			className='relative w-full min-w-0 max-w-xs'
			onBlur={onFocusOut}
		>
			<form
				role='search'
				onSubmit={event => {
					event.preventDefault()
					onSubmit()
				}}
				className='flex w-full items-center gap-2.5 rounded-xl border border-border/70 bg-surface p-1.5 pl-3.5 shadow-xs transition-colors focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/15 motion-reduce:transition-none'
			>
				<SearchIcon
					className='size-[18px] shrink-0 text-text-muted'
					strokeWidth={1.7}
					aria-hidden='true'
				/>
				<Field
					ref={inputRef}
					variant='plain'
					type='search'
					name='search'
					value={search}
					onFocus={onOpen}
					onChange={event => onSearchChange(event.target.value)}
					aria-label='Search workspaces'
					aria-controls={id}
					placeholder='Search workspaces...'
					autoComplete='off'
					maxLength={200}
					wrapperClassName='min-w-0 flex-1'
					className='py-2'
				/>
				<Button
					type='submit'
					aria-controls={id}
					aria-expanded={isOpen}
					variant='secondary'
					className='min-h-9 shrink-0 border-0 bg-primary-soft px-3 py-1.5 text-primary hover:bg-primary-soft/70'
				>
					Search
				</Button>
			</form>
			<SearchResults
				id={id}
				workspaces={workspaces}
				isOpen={isOpen}
				isLoading={isLoading}
				isError={isError}
				onSelect={onSelect}
			/>
		</div>
	)
}
