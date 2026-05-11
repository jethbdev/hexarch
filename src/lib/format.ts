/** Fixed locale so SSR (Node) and the browser render identical numeric/date text. */
const LOCALE = 'en-US';

export function formatInt(n: number | null | undefined): string {
	if (typeof n !== 'number') {
		console.warn('formatInt received invalid value:', n);
		return '0';
	}
	return n.toLocaleString(LOCALE);
}

export function formatDate(isoOrDate: string | Date | number): string {
	const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
	return d.toLocaleDateString(LOCALE);
}
