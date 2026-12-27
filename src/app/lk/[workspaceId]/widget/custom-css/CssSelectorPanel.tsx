import { Plus } from 'lucide-react'

import { Button, Heading } from '@/components/ui'
import { CSS_EDITOR_TOKEN_REGEX } from '@/constants'

import { WIDGET_CSS_SELECTORS } from './widget-css.data'

interface ICssSelectorPanelProps {
	value: string
	onInsert: (selector: string) => void
}

export function CssSelectorPanel({ value, onInsert }: ICssSelectorPanelProps) {
	const usedSelectors = new Set(
		Array.from(value.matchAll(CSS_EDITOR_TOKEN_REGEX), ([token]) => token)
	)

	const selectors = WIDGET_CSS_SELECTORS.filter(
		selector => !usedSelectors.has(selector)
	)

	return (
		selectors.length > 0 && (
			<div>
				<Heading title='Widget selectors' variant='caption' as='h3' />
				<p className='mb-3 text-xs leading-5 text-text-secondary'>
					Select a class to insert a CSS rule.
				</p>
				<ul className='flex list-none flex-wrap gap-1.5'>
					{selectors.map(selector => (
						<li key={selector} className='flex'>
							<Button
								variant='secondary'
								onClick={() => onInsert(selector)}
								aria-label={`Insert ${selector}`}
								className='min-h-8 gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] text-text-secondary hover:border-primary/50 hover:text-primary'
							>
								<Plus
									className='size-3 shrink-0 text-primary'
									strokeWidth={1.8}
									aria-hidden='true'
								/>
								{selector}
							</Button>
						</li>
					))}
				</ul>
			</div>
		)
	)
}
