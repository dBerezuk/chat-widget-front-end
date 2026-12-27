'use client'

import { RotateCcw } from 'lucide-react'
import { use, useState } from 'react'
import { browser } from 'react-dom'
import { FormProvider } from 'react-hook-form'

import { Button, StatusBanner, Tabs } from '@/components/ui'

import { CustomizerPanel } from './CustomizerPanel'
import type { IPreviewStateProps } from './preview/preview.types'
import { WidgetPreview } from './preview/WidgetPreview'
import { useWidgetCustomizer } from './useWidgetCustomizer'
import { WIDGET_TAB_LIST_CLASS, WIDGET_TABS } from './widget-customizer.data'
import type { TWidgetTab } from './widget-customizer.types'
import { WidgetCustomizerSkeleton } from './WidgetCustomizerSkeleton'

export function WidgetCustomizer({ isMobile, isOpen }: IPreviewStateProps) {
	use(browser())

	const [tab, setTab] = useState<TWidgetTab>('content')
	const { widget, form, isLoading, error, isPending, onSubmit } =
		useWidgetCustomizer(setTab)

	const { isDirty } = form.formState

	return isLoading ? (
		<WidgetCustomizerSkeleton isMobile={isMobile} isOpen={isOpen} />
	) : error ? (
		<StatusBanner error={error} />
	) : (
		widget && (
			<FormProvider {...form}>
				<form onSubmit={onSubmit} noValidate aria-busy={isPending}>
					<div className='mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5'>
						<div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
							<span className='flex min-w-28 items-center gap-2 text-xs font-medium text-text-secondary'>
								<span
									aria-hidden='true'
									className={`size-1.5 rounded-full ${widget.isActive ? 'bg-success' : 'bg-text-muted'}`}
								/>
								{widget.isActive ? 'Widget enabled' : 'Widget disabled'}
							</span>
							<span
								role='status'
								className={`min-w-28 text-xs ${isDirty ? 'text-warning' : 'text-text-muted'}`}
							>
								{isPending
									? 'Saving changes…'
									: isDirty
										? 'Unsaved changes'
										: 'All changes saved'}
							</span>
						</div>
						<div className='flex flex-wrap gap-2'>
							<Button
								variant='secondary'
								onClick={() => form.reset()}
								disabled={!isDirty || isPending}
								className='gap-1.5 px-3'
							>
								<RotateCcw
									className='size-3.5'
									aria-hidden='true'
									strokeWidth={1.7}
								/>
								Reset
							</Button>
							<Button type='submit' disabled={!isDirty} isLoading={isPending}>
								Save changes
							</Button>
						</div>
					</div>

					<div className='grid items-start gap-6 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]'>
						<fieldset
							disabled={isPending}
							className='min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-5'
						>
							<legend className='sr-only'>Widget customization</legend>
							<Tabs
								items={WIDGET_TABS}
								value={tab}
								onChange={setTab}
								label='Widget settings'
								listClassName={WIDGET_TAB_LIST_CLASS}
							>
								<CustomizerPanel tab={tab} publicKey={widget.publicKey} />
							</Tabs>
						</fieldset>
						<WidgetPreview />
					</div>
				</form>
			</FormProvider>
		)
	)
}
