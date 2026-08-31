import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type Theme = 'dark' | 'light';

const initialTheme: Theme = browser
	? ((localStorage.getItem('hexarch_theme') as Theme) || 'dark')
	: 'dark';

export const theme = writable<Theme>(initialTheme);

if (browser) {
	theme.subscribe((val) => {
		localStorage.setItem('hexarch_theme', val);
		if (val === 'dark') {
			document.documentElement.classList.add('dark');
			document.documentElement.setAttribute('data-theme', 'dark');
		} else {
			document.documentElement.classList.remove('dark');
			document.documentElement.setAttribute('data-theme', 'light');
		}
	});
}

export function toggleTheme() {
	theme.update((curr) => (curr === 'dark' ? 'light' : 'dark'));
}

export function setTheme(newTheme: Theme) {
	theme.set(newTheme);
}
