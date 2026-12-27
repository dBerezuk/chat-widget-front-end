'use client'

import { usePathname } from 'next/navigation'
import { use } from 'react'

import { Button } from '../../button'
import type { TPageWrapperMenuData } from '../page-wrapper.types'

interface IPageWrapperSidebarProps {
	menuData: TPageWrapperMenuData
}

export function PageWrapperSidebar({ menuData }: IPageWrapperSidebarProps) {
	const pathname = usePathname()

	const menu = Array.isArray(menuData) ? menuData : use(menuData)

	return (
		<ul className='space-y-1'>
			{menu.map(({ label, href }) => {
				const isActive = pathname === href

				return (
					<li key={href}>
						<Button
							variant='menu'
							href={href}
							isActive={isActive}
							aria-current={isActive ? 'page' : undefined}
						>
							{label}
						</Button>
					</li>
				)
			})}
		</ul>
	)
}
