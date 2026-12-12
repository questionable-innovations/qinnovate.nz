import type { Craft } from '$lib/fleet';

export type Portfolio = {
	name: string;
	url: string;
	/** a sentence or two */
	about: string;
	/** about three projects */
	work: string[];
	/** optional: which spacecraft to fly; one is picked for you otherwise */
	craft?: Craft;
};

// To join, copy an entry, paste it at the end and make it yours. Your orbit is assigned
// automatically by position in the list, so adding to the end leaves everyone else's alone.
export const PORTFOLIOS: Portfolio[] = [
	{
		name: 'Jasper M-W',
		url: 'https://jmw.nz',
		about: 'Software engineer at Watchful, and part-time computer systems engineering student.',
		work: ['HorseBot', 'Arcade Chess', 'SCCharts Lab'],
		craft: 'panels'
	},
	{
		name: 'Taine Reader',
		url: 'https://reader.nz',
		about: 'Computer systems engineering student, working where the digital world meets the physical one.',
		work: ['Taser Chess', 'Grin Reaper', 'Threatinator'],
		craft: 'cubesat'
	},
	{
		name: 'Connor Hare',
		url: 'https://laspruca.nz',
		about: 'Senior software engineer at Watchful, studying software engineering. Keen on trains.',
		work: ['Ocean Tax', 'Dirty Watts', 'ST Lang'],
		craft: 'sputnik'
	},
	{
		name: 'Jacobtread',
		url: 'https://jacobtread.com',
		about: 'Full-stack developer with a soft spot for Rust and reverse engineering.',
		work: ['Pocket Relay', 'Docbox', 'Tilepad'],
		craft: 'dish'
	}
];
