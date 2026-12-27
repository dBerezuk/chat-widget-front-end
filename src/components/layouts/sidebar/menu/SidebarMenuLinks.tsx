import { usePathname } from 'next/navigation'

import { Button } from '@/components/ui'
import { cn } from '@/utils'

import type { ISidebarMenu } from './sidebar.types'

interface ISidebarMenuLinksProps extends Pick<ISidebarMenu, 'items'> {
	isScrollable: boolean
}

export function SidebarMenuLinks({
	items,
	isScrollable
}: ISidebarMenuLinksProps) {
	const pathname = usePathname()

	return (
		<ul className={cn('space-y-1', isScrollable && 'max-h-64 overflow-y-auto')}>
			{items.map(
				({
					label,
					href,
					icon: Icon,
					isActive: itemIsActive,
					matchNested = false
				}) => {
					const isActive =
						itemIsActive ??
						(pathname === href ||
							(matchNested && pathname.startsWith(`${href}/`)))

					return (
						<li key={href}>
							<Button
								variant='menu'
								isActive={isActive}
								href={href}
								aria-current={isActive ? 'page' : undefined}
								className='px-2.5 font-medium'
							>
								<Icon
									className='size-[18px] shrink-0'
									strokeWidth={1.7}
									aria-hidden='true'
								/>
								<span className='truncate'>{label}</span>
							</Button>
						</li>
					)
				}
			)}
		</ul>
	)
}
