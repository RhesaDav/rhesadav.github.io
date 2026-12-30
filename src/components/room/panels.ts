export const panels = [
	{ id: 'projects', label: 'PC', title: 'Projects' },
	{ id: 'experience', label: 'Board', title: 'Experience' },
	{ id: 'about', label: 'Bookshelf', title: 'About' },
	{ id: 'contact', label: 'Phone', title: 'Contact' },
] as const;

export type PanelId = (typeof panels)[number]['id'];
