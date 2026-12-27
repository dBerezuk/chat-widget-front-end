import { Moon, Sun } from 'lucide-react'
import { useFormContext } from 'react-hook-form'

import { WIDGET_ICONS } from '@/components/elements/chat-widget'
import { CheckboxCard, Heading } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'

import { BrandColorPicker } from './brand-color-picker'
import { WidgetOptionGroup } from './WidgetOptionGroup'

export function AppearancePanel() {
	const { register } = useFormContext<TWidgetCustomizerForm>()

	return (
		<div className='space-y-6'>
			<Heading
				title='Make it yours'
				description='A small detail that feels like part of your website.'
			/>
			<BrandColorPicker />
			<WidgetOptionGroup
				label='Widget theme'
				name='settings.theme'
				options={[
					{ value: 'light', label: 'Light', icon: Sun },
					{ value: 'dark', label: 'Dark', icon: Moon }
				]}
			/>
			<WidgetOptionGroup
				label='Position'
				name='settings.position'
				options={[
					{ value: 'left', label: 'Bottom left' },
					{ value: 'right', label: 'Bottom right' }
				]}
			/>
			<WidgetOptionGroup
				label='Corners'
				name='settings.cornerStyle'
				options={[
					{ value: 'soft', label: 'Soft' },
					{ value: 'rounded', label: 'Rounded' }
				]}
			/>
			<WidgetOptionGroup
				label='Launcher icon'
				name='settings.launcherIcon'
				options={[
					{ value: 'message', label: 'Chat', icon: WIDGET_ICONS.message },
					{ value: 'headset', label: 'Support', icon: WIDGET_ICONS.headset },
					{ value: 'sparkles', label: 'Spark', icon: WIDGET_ICONS.sparkles }
				]}
			/>
			<CheckboxCard
				{...register('settings.showBranding')}
				label='Show "Powered by Chat Widget"'
			/>
		</div>
	)
}
