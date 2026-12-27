export interface IPageWrapperMenuItem {
	label: string
	href: string
}

export type TPageWrapperMenuData =
	IPageWrapperMenuItem[] | Promise<IPageWrapperMenuItem[]>
