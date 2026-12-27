'use client'

import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Toaster as SonnerToaster } from 'sonner'

export function Toaster() {
	return (
		<div onClick={event => event.nativeEvent.stopImmediatePropagation()}>
			<SonnerToaster
				style={{ zIndex: 100 }}
				position='top-right'
				closeButton
				duration={5000}
				visibleToasts={3}
				icons={{
					error: <CircleAlert className='size-4 text-danger' />,
					success: <CircleCheck className='size-4 text-success' />,
					info: <Info className='size-4 text-info' />,
					warning: <TriangleAlert className='size-4 text-warning' />
				}}
				toastOptions={{
					classNames: {
						toast:
							'gap-3! rounded-xl! border-border! bg-surface! font-sans! text-sm! text-text-primary! shadow-lg! shadow-text-primary/5!',
						title: 'font-medium! leading-5!',
						description: 'text-text-secondary!',
						closeButton:
							'cursor-pointer! border-border! bg-surface! text-text-muted! hover:bg-surface-hover! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'
					}
				}}
			/>
		</div>
	)
}
