import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { authService } from '@/services'

export function useLogout(redirectTo = PAGES.login) {
	const queryClient = useQueryClient()
	const router = useRouter()

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.auth('logout'),
		mutationFn: () => authService.logout(),
		onSuccess: () => {
			queryClient.clear()

			router.replace(redirectTo)
		}
	})

	const onLogout = () => mutation.mutate()

	return { onLogout, isPending: mutation.isPending }
}
