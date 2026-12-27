'use client'

import { use, useId } from 'react'
import { browser } from 'react-dom'

import { Heading } from '@/components/ui'

import { ACCENT_COLORS } from './appearance.data'
import { ColorThemeCard } from './ColorThemeCard'
import { useAccentColor } from './useAccentColor'

export function ColorTheme() {
	use(browser())

	const { accentColor, onChangeAccentColor } = useAccentColor()

	const headingId = useId()

	return (
		<fieldset aria-labelledby={headingId}>
			<Heading
				title='Accent color'
				titleId={headingId}
				description='Choose the accent used across your workspace.'
				variant='label'
				as='h3'
			/>

			<div className='mt-5 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3'>
				{ACCENT_COLORS.map(color => (
					<ColorThemeCard
						key={color.value}
						color={color}
						isSelected={accentColor === color.value}
						onChange={onChangeAccentColor}
					/>
				))}
			</div>
			<p className='mt-4 text-xs text-text-muted'>
				Saved automatically for this browser.
			</p>
		</fieldset>
	)
}
