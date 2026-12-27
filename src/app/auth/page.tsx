import { redirect } from 'next/navigation'

import { PAGES } from '@/config/pages.config'

export default function AuthPage() {
	redirect(PAGES.login)
}
