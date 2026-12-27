import { CodeXml, FileText, Globe2, Paintbrush } from 'lucide-react'

import type { ITab } from '@/components/ui'

import type { TWidgetTab } from './widget-customizer.types'

export const WIDGET_TAB_LIST_CLASS =
	'grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.75fr)]'

export const WIDGET_TABS: ITab<TWidgetTab>[] = [
	{ value: 'content', label: 'Content', icon: FileText },
	{ value: 'appearance', label: 'Appearance', icon: Paintbrush },
	{ value: 'website', label: 'Website', icon: Globe2 },
	{ value: 'css', label: 'CSS', icon: CodeXml }
]
