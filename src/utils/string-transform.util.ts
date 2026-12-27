export const concatStrings = (...values: Array<string | undefined>) =>
	values
		.map(value => value?.trim())
		.filter(Boolean)
		.join(' ')

export const getFirstLetter = (value?: string) =>
	value?.trim().charAt(0).toUpperCase() || 'U'
