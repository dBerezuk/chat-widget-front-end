import type { IPreviewStateProps } from '../preview/preview.types'

type TPreviewQueryValue = string | string[] | null | undefined

export function getPreviewState(
	preview: TPreviewQueryValue,
	chat: TPreviewQueryValue
): IPreviewStateProps {
	return {
		isMobile: (Array.isArray(preview) ? preview[0] : preview) === 'mobile',
		isOpen: (Array.isArray(chat) ? chat[0] : chat) !== 'closed'
	}
}
