import { Building2 } from 'lucide-react'

import { Button } from '@/components/ui'
import { PAGES } from '@/config'
import type { IWorkspaceWithRole } from '@/types'

import { SearchResultsSkeleton } from './SearchResultsSkeleton'

interface ISearchResultsProps {
	id: string
	workspaces: IWorkspaceWithRole[]
	isOpen: boolean
	isLoading: boolean
	isError: boolean
	onSelect: () => void
}

export function SearchResults({
	id,
	workspaces,
	isOpen,
	isLoading,
	isError,
	onSelect
}: ISearchResultsProps) {
	return (
		<div
			id={id}
			data-open={isOpen}
			inert={!isOpen}
			aria-hidden={!isOpen}
			aria-label='Workspace search results'
			role='region'
			className='dropdown-transition absolute top-full left-0 z-40 mt-2 w-full rounded-xl border border-border bg-surface p-2 shadow-lg shadow-text-primary/[0.08]'
		>
			<p className='px-2 pt-1 pb-2 text-xs font-semibold tracking-wide text-text-muted uppercase'>
				Workspaces
			</p>
			{isLoading ? (
				<SearchResultsSkeleton />
			) : isError ? (
				<p role='status' className='px-3 py-3 text-sm text-text-secondary'>
					Unable to search workspaces.
				</p>
			) : workspaces.length ? (
				<ul className='max-h-64 space-y-1 overflow-y-auto'>
					{workspaces.map(workspace => (
						<li key={workspace.id}>
							<Button
								variant='menu'
								href={PAGES.workspaceEntry(workspace)}
								prefetch={false}
								onNavigate={onSelect}
								data-search-result
								className='min-h-10 lg:min-h-10'
							>
								<Building2
									className='size-5 shrink-0 text-text-muted'
									strokeWidth={1.7}
									aria-hidden='true'
								/>
								<span className='min-w-0 flex-1 truncate text-text-primary'>
									{workspace.title}
								</span>
								{workspace.role && (
									<span className='shrink-0 text-xs capitalize text-text-muted'>
										{workspace.role.toLowerCase()}
									</span>
								)}
							</Button>
						</li>
					))}
				</ul>
			) : (
				<p role='status' className='px-3 py-3 text-sm text-text-secondary'>
					No workspaces found.
				</p>
			)}
		</div>
	)
}
