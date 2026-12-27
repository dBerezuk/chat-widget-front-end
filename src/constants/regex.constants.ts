export const TOKEN_REGEX = /^[a-f0-9]{64}$/i
export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/
export const HEX_COLOR_REGEX = /^#[0-9a-f]{6}$/i
export const DOMAIN_SEPARATOR_REGEX = /[\n,]+/
export const HOSTNAME_REGEX =
	/^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i

export const WIDGET_CSS_UNSUPPORTED_REGEX =
	/\\|@|(?:url|src|image(?:-set)?)\s*\(/i
export const CSS_EDITOR_INDENT_REGEX = /^[\t ]*/
export const CSS_EDITOR_TOKEN_REGEX =
	/(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(#[0-9a-f]{3,8}\b)|(-?(?:\d*\.\d+|\d+)(?:%|[a-z]+)?)|(\.[a-z_-][\w-]*)|([a-z_-][\w-]*)|([{}:;(),])/gi

export const HTML_EDITOR_TAG_REGEX =
	/(<!--[\s\S]*?(?:-->|$))|(<\/?!?[a-z][\w:-]*(?:[^<>"']|"[^"]*"?|'[^']*'?)*>?)/gi
export const HTML_EDITOR_TOKEN_REGEX =
	/(^<\/?!?[\w:-]+)|(=\s*(?:"[^"]*"?|'[^']*'?|[^\s>]+))|([^\s/<>="']+)|(\/?>)/g
