export type TJsonValue =
	string | number | boolean | null | TJsonValue[] | IJsonObject

export interface IJsonObject {
	[key: string]: TJsonValue
}
