// Fields hold text while somebody types. Empty becomes null and numbers become numbers on the way out.
export const toText = (value) => (value === null || value === undefined ? '' : String(value))
export const toNumber = (text) => (text.trim() === '' ? null : Number(text))
