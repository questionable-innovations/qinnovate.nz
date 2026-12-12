// The spacecraft and orbits handed out to the people in portfolios.ts.

import type { Satellite } from '$lib/options/kessler';

const DEG = Math.PI / 180;

/** outlines in a 24-unit box centred on 0,0, flying towards +x */
export const CRAFT = {
	/** solar panels either side */
	panels: 'M-3.5-3h7v6h-7zM0-3v-2M0 3v2M-2.5-11h5v6h-5zM-2.5 5h5v6h-5zM-2.5-8h5M-2.5 8h5',
	/** a box with a lens */
	cubesat: 'M-5.5-5.5h11v11h-11zM2.75 0a2.75 2.75 0 1 1-5.5 0a2.75 2.75 0 1 1 5.5 0M-5.5-5.5l-5-5M-5.5 5.5l-5 5',
	/** a ball trailing four aerials */
	sputnik: 'M9 0a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0M.4-1.8l-11.4-3M.4 1.8l-11.4 3M2-3.8l-10-6.7M2 3.8l-10 6.7',
	/** a relay dish */
	dish: 'M-9-3.5h6v7h-6zM-3 0h3M5-8.5c-6.5 4-6.5 13 0 17zM5 0h5M10-1v2'
};

export type Craft = keyof typeof CRAFT;

const NAMES = Object.keys(CRAFT) as Craft[];

export const craftFor = (i: number, chosen?: Craft) => CRAFT[chosen ?? NAMES[i % NAMES.length]];

// found by search, each one fitted around those before it: on screen, clear of the title and of
// each other for most of the first three minutes (desktop and phone)
const ORBITS: Satellite[] = [
	{ a: 1.949, e: 0.006, inc: 115.2 * DEG, raan: 0.52, argp: 0, M0: 6.17 },
	{ a: 1.309, e: 0.021, inc: 111.7 * DEG, raan: 1.97, argp: 0, M0: 1.7 },
	{ a: 1.848, e: 0.016, inc: 153.1 * DEG, raan: 0.15, argp: 0, M0: 5.06 },
	{ a: 1.583, e: 0.028, inc: 116.1 * DEG, raan: 3.96, argp: 0, M0: 1.28 },
	{ a: 1.745, e: 0.002, inc: 105.1 * DEG, raan: 5.04, argp: 0, M0: 5.85 },
	{ a: 1.949, e: 0.012, inc: 106.8 * DEG, raan: 3.57, argp: 0, M0: 1.38 },
	{ a: 1.351, e: 0.007, inc: 94.3 * DEG, raan: 1.14, argp: 0, M0: 4.97 },
	{ a: 1.43, e: 0.023, inc: 30.5 * DEG, raan: 1.45, argp: 0, M0: 4.3 },
	{ a: 1.531, e: 0, inc: 133.5 * DEG, raan: 2.29, argp: 0, M0: 1.72 },
	{ a: 1.78, e: 0.012, inc: 109 * DEG, raan: 0.1, argp: 0, M0: 4.29 },
	{ a: 1.653, e: 0.005, inc: 114.6 * DEG, raan: 1.7, argp: 0, M0: 2.4 },
	{ a: 1.909, e: 0.021, inc: 126.7 * DEG, raan: 2.76, argp: 0, M0: 1.91 }
];

/** past the end of the list, share an orbit from further round it */
export const orbitFor = (i: number): Satellite => {
	const orbit = ORBITS[i % ORBITS.length];
	return { ...orbit, M0: orbit.M0 + Math.floor(i / ORBITS.length) * 2.4 };
};
