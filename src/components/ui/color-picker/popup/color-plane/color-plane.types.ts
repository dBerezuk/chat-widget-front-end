import type { IColorHsv } from '../../color-picker.types'

export interface IColorPlaneProps {
	value: IColorHsv
	onChange: (value: IColorHsv) => void
}
