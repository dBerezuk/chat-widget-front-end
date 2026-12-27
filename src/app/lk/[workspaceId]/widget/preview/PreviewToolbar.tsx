import type { ReactNode } from 'react'

import { Heading } from '@/components/ui'

interface IPreviewToolbarProps {
	children: ReactNode
}

export function PreviewToolbar({ children }: IPreviewToolbarProps) {
	return (
		<div className='mb-4 flex min-h-[50px] items-center justify-between gap-3'>
			<Heading
				title='Live preview'
				variant='caption'
				as='h2'
				className='mb-0'
			/>
			{children}
		</div>
	)
}
