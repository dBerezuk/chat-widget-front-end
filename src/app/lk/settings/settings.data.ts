import type { IPageWrapperMenuItem } from '@/components/ui'
import { PAGES } from '@/config/pages.config'

export const PROFILE_SETTINGS_MENU: IPageWrapperMenuItem[] = [
	{ label: 'Account', href: PAGES.settings },
	{ label: 'Appearance', href: PAGES.settingsAppearance },
	{ label: 'Notifications', href: PAGES.settingsNotifications },
	{ label: 'Language', href: PAGES.settingsLanguage }
]
