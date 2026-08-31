import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Theme = 'dark' | 'light';

const initialTheme: Theme = browser
	? ((localStorage.getItem('hexarch_theme') as Theme) || 'dark')
	: 'dark';

export const theme = writable<Theme>(initialTheme);

if (browser) {
	theme.subscribe((val) => {
		try {
			localStorage.setItem('hexarch_theme', val);
			document.documentElement.classList.remove('dark', 'light');
			document.documentElement.classList.add(val);
			document.documentElement.setAttribute('data-theme', val);
		} catch (e) {}
	});
}

export function toggleTheme() {
	theme.update((curr) => (curr === 'dark' ? 'light' : 'dark'));
}

export function setTheme(newTheme: Theme) {
	theme.set(newTheme);
}
