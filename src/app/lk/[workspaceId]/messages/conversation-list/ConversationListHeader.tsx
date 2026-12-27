import { Search } from 'lucide-react'

import { Field, Heading } from '@/components/ui'

interface IConversationListHeaderProps {
	search: string
	onSearchChange: (value: string) => void
}

export function ConversationListHeader({
	search,
	onSearchChange
}: IConversationListHeaderProps) {
	return (
		<header className='space-y-3 pb-3'>
			<Heading title='Messages' variant='page' className='mb-4' />
			<div className='relative'>
				<Search
					className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted'
					aria-hidden='true'
				/>
				<Field
					type='search'
					value={search}
					onChange={event => onSearchChange(event.currentTarget.value)}
					aria-label='Search conversations'
					placeholder='Search conversations...'
					maxLength={200}
					className='min-h-10 py-2 pl-9'
				/>
			</div>
		</header>
	)
}
