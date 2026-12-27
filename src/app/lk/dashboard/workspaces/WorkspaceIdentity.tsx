import { Building2 } from 'lucide-react'

import { Link } from '@/components/ui'
import { PAGES } from '@/config'
import type { IUserDashboardWorkspace } from '@/types'

interface IWorkspaceIdentityProps {
	workspace: IUserDashboardWorkspace
}

export function WorkspaceIdentity({ workspace }: IWorkspaceIdentityProps) {
	const href = PAGES.workspaceEntry(workspace)

	return (
		<Link
			href={href}
			className='flex gap-2.5 text-text-primary hover:text-primary hover:no-underline'
		>
			<span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary'>
				<Building2 className='size-5' strokeWidth={1.7} aria-hidden='true' />
			</span>
			<div className='min-w-0'>
				<p className='truncate font-medium'>{workspace.title}</p>
				<p className='text-xs font-normal text-text-muted capitalize'>
					{workspace.role.toLowerCase()}
				</p>
			</div>
		</Link>
	)
}
