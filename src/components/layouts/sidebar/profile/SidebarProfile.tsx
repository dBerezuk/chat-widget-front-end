import { ChevronRight } from 'lucide-react'
import { use } from 'react'
import { browser } from 'react-dom'

import { Avatar, Button } from '@/components/ui'
import { PAGES } from '@/config/pages.config'
import { useProfile } from '@/hooks'

import { SidebarProfileSkeleton } from './SidebarProfileSkeleton'

export function SidebarProfile() {
	use(browser())

	const { user, name, isPending } = useProfile()

	return isPending ? (
		<SidebarProfileSkeleton />
	) : (
		user && (
			<Button
				variant='menu'
				href={PAGES.settings}
				aria-label={`${name}, open account settings`}
				className='min-h-13 rounded-xl px-2 py-1.5 text-text-primary lg:min-h-13'
			>
				<Avatar name={user.firstName} />

				<span className='min-w-0 flex-1'>
					<span className='block truncate text-sm leading-5 font-medium'>
						{name}
					</span>
					<span className='mt-0.5 block truncate text-[11px] leading-4 font-normal text-text-muted'>
						{user.email}
					</span>
				</span>

				<ChevronRight
					className='size-4 shrink-0 text-text-muted'
					aria-hidden='true'
				/>
			</Button>
		)
	)
}
