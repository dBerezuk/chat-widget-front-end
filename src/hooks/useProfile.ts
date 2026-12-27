'use client'

import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '@/config/query-keys.config'
import { userService } from '@/services'
import { concatStrings } from '@/utils'

export function useProfile() {
	const { data: user, isPending } = useQuery({
		queryKey: QUERY_KEYS.user.me,
		queryFn: () => userService.me(),
		staleTime: 60 * 1000
	})

	const name = user
		? concatStrings(user.firstName, user.lastName)
		: 'Your account'

	return { user, name, isPending }
}
