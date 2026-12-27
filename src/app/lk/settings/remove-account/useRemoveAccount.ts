import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { PAGES } from '@/config/pages.config'
import { QUERY_KEYS } from '@/config/query-keys.config'
import { userService } from '@/services'

export function useRemoveAccount() {
	const queryClient = useQueryClient()
	const router = useRouter()

	const mutation = useMutation({
		mutationKey: QUERY_KEYS.user.remove,
		mutationFn: () => userService.remove()
	})

	const onRemove = (onClose: () => void) =>
		mutation.mutate(undefined, {
			onSuccess: () => {
				onClose()

				queryClient.clear()

				router.replace(PAGES.login)

				toast.success('Account deleted')
			}
		})

	return { isPending: mutation.isPending, onRemove }
}
