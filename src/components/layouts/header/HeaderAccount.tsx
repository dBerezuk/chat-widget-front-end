import { Button } from '@/components/ui'
import { PAGES } from '@/config'
import { getIsAuthenticated } from '@/server-actions/auth'

export async function HeaderAccount() {
	const isAuthenticated = await getIsAuthenticated()

	return (
		<Button
			href={isAuthenticated ? PAGES.lk : PAGES.login}
			className='min-w-28 shrink-0 whitespace-nowrap'
		>
			{isAuthenticated ? 'My account' : 'Sign in'}
		</Button>
	)
}
