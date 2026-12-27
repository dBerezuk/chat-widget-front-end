'use client'

import { Suspense } from 'react'

import { Logo } from '@/components/elements'
import { PAGES } from '@/config/pages.config'

import { SidebarMenu, SidebarMenuSkeleton } from './menu'
import { SidebarProfile, SidebarProfileSkeleton } from './profile'

export function Sidebar() {
	return (
		<aside className='sticky top-4 z-30 flex h-[calc(100svh-2rem)] w-64 shrink-0 flex-col rounded-2xl border border-border/70 bg-surface shadow-lg shadow-text-primary/[0.025]'>
			<div className='mx-4 flex min-h-20 items-center justify-between gap-3 border-b border-border/60 px-2 py-3'>
				<Logo href={PAGES.lk} aria-label='Chat Widget dashboard' />
			</div>

			<div className='flex min-h-0 flex-1 flex-col px-4 py-3'>
				<Suspense fallback={<SidebarMenuSkeleton />}>
					<SidebarMenu />
				</Suspense>

				<div className='mt-auto border-t border-border pt-3'>
					<Suspense fallback={<SidebarProfileSkeleton />}>
						<SidebarProfile />
					</Suspense>
				</div>
			</div>
		</aside>
	)
}
