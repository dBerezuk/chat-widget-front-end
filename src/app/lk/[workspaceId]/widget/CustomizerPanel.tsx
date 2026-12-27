import { CustomCssPanel } from './custom-css/CustomCssPanel'
import { AppearancePanel } from './panels/appearance'
import { ContentPanel } from './panels/content'
import { WebsitePanel } from './panels/website'
import type { TWidgetTab } from './widget-customizer.types'

interface ICustomizerPanelProps {
	tab: TWidgetTab
	publicKey: string
}

const PANELS = {
	content: ContentPanel,
	appearance: AppearancePanel,
	css: CustomCssPanel
}

export function CustomizerPanel({ tab, publicKey }: ICustomizerPanelProps) {
	if (tab === 'website') return <WebsitePanel publicKey={publicKey} />
	const Panel = PANELS[tab]

	return <Panel />
}
