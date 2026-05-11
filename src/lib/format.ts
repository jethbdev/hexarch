/** Fixed locale so SSR (Node) and the browser render identical numeric/date text. */
const LOCALE = 'en-US';

export function formatInt(n: number): string {
	return n.toLocaleString(LOCALE);
}

export function formatDate(isoOrDate: string | Date | number): string {
	const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
	return d.toLocaleDateString(LOCALE);
}
