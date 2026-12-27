import { useSearchParams } from 'next/navigation'

import { getPreviewState } from '../utils'

export function usePreviewState() {
	const searchParams = useSearchParams()
	const { isMobile, isOpen } = getPreviewState(
		searchParams.get('preview'),
		searchParams.get('chat')
	)

	const onChangeParam = (key: 'preview' | 'chat', value: string) => {
		const url = new URL(window.location.href)
		url.searchParams.set(key, value)
		window.history.replaceState(null, '', url)
	}

	const onChangeSize = (mobile: boolean) =>
		onChangeParam('preview', mobile ? 'mobile' : 'desktop')
	const onChangeOpen = (open: boolean) =>
		onChangeParam('chat', open ? 'open' : 'closed')

	return { isMobile, isOpen, onChangeSize, onChangeOpen }
}
