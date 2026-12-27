import type { PropsWithChildren } from 'react'

import { Logout } from '@/components/elements'
import { PageWrapper } from '@/components/ui'

import { RemoveAccount } from './remove-account'
import { PROFILE_SETTINGS_MENU } from './settings.data'

export default function ProfileSettingsLayout({ children }: PropsWithChildren) {
	return (
		<PageWrapper
			title='Profile settings'
			menuData={PROFILE_SETTINGS_MENU}
			sidebarActions={
				<div className='space-y-1'>
					<Logout />

					<RemoveAccount />
				</div>
			}
		>
			{children}
		</PageWrapper>
	)
}
