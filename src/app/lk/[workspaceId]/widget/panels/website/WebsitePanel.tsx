import { useFormContext } from 'react-hook-form'

import { CheckboxCard, Field, Heading } from '@/components/ui'
import type { TWidgetCustomizerForm } from '@/schemas'

import { WidgetInstallCode } from './WidgetInstallCode'

interface IWebsitePanelProps {
	publicKey: string
}

export function WebsitePanel({ publicKey }: IWebsitePanelProps) {
	const {
		register,
		formState: { errors }
	} = useFormContext<TWidgetCustomizerForm>()

	return (
		<div className='space-y-6'>
			<Heading
				title='Ready for your website'
				description='Manage the widget’s availability and website domains.'
			/>
			<CheckboxCard
				{...register('isActive')}
				label='Enable widget'
				description='Keep your widget available for your visitors.'
				error={errors.isActive?.message}
			/>
			<div>
				<Field
					{...register('allowedDomains')}
					type='textarea'
					label='Website domains'
					placeholder={'example.com\nshop.example.com'}
					rows={5}
					error={errors.allowedDomains?.message}
					className='font-mono text-xs'
				/>
				<p className='mt-2 text-xs leading-5 text-text-muted'>
					One hostname per line, without https:// or a path. Save changes to
					allow these websites.
				</p>
			</div>
			<WidgetInstallCode publicKey={publicKey} />
		</div>
	)
}
