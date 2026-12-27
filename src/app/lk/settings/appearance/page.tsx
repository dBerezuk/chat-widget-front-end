import type { Metadata } from 'next'
import { Suspense } from 'react'

import { Heading } from '@/components/ui'

import { ColorTheme } from './ColorTheme'
import { ColorThemeSkeleton } from './ColorThemeSkeleton'

export const metadata: Metadata = { title: 'Appearance' }

export default function AppearanceSettingsPage() {
	return (
		<>
			<Heading
				title='Appearance'
				description='Make your workspace feel like yours.'
				className='mb-6'
			/>

			<Suspense fallback={<ColorThemeSkeleton />}>
				<ColorTheme />
			</Suspense>
		</>
	)
}
