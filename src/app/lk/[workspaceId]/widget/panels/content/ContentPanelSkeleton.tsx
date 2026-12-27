import { Heading, Skeleton } from '@/components/ui'
import { cn } from '@/utils'

import {
	CONTENT_FIELD_HEIGHTS,
	CONTENT_FIELDS,
	CONTENT_PANEL_HEADING,
	CONTENT_PANEL_HINT
} from './content-panel.data'

export function ContentPanelSkeleton() {
	return (
		<div className='space-y-5'>
			<Heading {...CONTENT_PANEL_HEADING} className='mb-6' />
			{CONTENT_FIELDS.map(({ name, label, type }) => (
				<div key={name} className='space-y-1.5'>
					<div className='relative w-fit max-w-full'>
						<Heading
							title={label}
							variant='caption'
							as='label'
							className='invisible mb-0'
						/>
						<Skeleton className='absolute inset-0 h-auto w-auto' />
					</div>
					<Skeleton className={cn('rounded-lg', CONTENT_FIELD_HEIGHTS[type])} />
				</div>
			))}
			<p className='text-xs leading-5 text-text-muted'>{CONTENT_PANEL_HINT}</p>
		</div>
	)
}
