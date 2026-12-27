'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type PropsWithChildren, useState } from 'react'

import { Toaster } from '@/components/ui'
import { QUERY_CLIENT_OPTIONS } from '@/config/query-client.config'

export function MainProvider({ children }: PropsWithChildren) {
	const [queryClient] = useState(() => new QueryClient(QUERY_CLIENT_OPTIONS))

	return (
		<QueryClientProvider client={queryClient}>
			{children}

			<Toaster />
		</QueryClientProvider>
	)
}
