import type { ApexOptions } from 'apexcharts'

import { useChartTheme } from './useChartTheme'

export function useChartOptions() {
	const theme = useChartTheme()
	const options: ApexOptions = {
		chart: {
			background: 'transparent',
			fontFamily: 'inherit',
			foreColor: theme.muted,
			toolbar: { show: false },
			animations: { enabled: false },
			zoom: { enabled: false }
		},
		theme: { mode: theme.mode },
		tooltip: { theme: theme.mode },
		dataLabels: { enabled: false },
		grid: { borderColor: theme.border, strokeDashArray: 3 },
		legend: { labels: { colors: theme.text } }
	}

	return { theme, options }
}
