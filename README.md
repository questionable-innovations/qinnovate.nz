# qinnovate.nz

Landing page for Questionable Innovations: low Earth orbit after a Kessler
cascade, about 100k debris points propagated on the GPU from orbital elements.
Tap an object to break it up (the amber one is load-bearing). Raw WebGL2, no 3D library.

SvelteKit on a Cloudflare Worker, prerendered.

```sh
pnpm install
pnpm dev      # local
pnpm deploy   # build + wrangler deploy (needs a wrangler login with access to the qinnovate.nz zone)
```

## Add your portfolio

Add yourself to the end of the list in [`src/lib/portfolios.ts`](src/lib/portfolios.ts) and open a PR
(the pencil icon on GitHub is enough, no need to run anything):

```ts
{
	name: 'Your Name',
	url: 'https://example.com',
	about: 'A sentence or two about you.',
	work: ['A project', 'Another one', 'A third']
}
```

You get an orbit and a spacecraft automatically. To choose the craft, add
`craft: 'panels'`, `'cubesat'`, `'sputnik'` or `'dish'`.

## Where things are

- `src/lib/options/kessler.ts`: the scene (swarm generation, shaders, intro, adaptive quality)
- `src/lib/portfolios.ts`: whose portfolios are in orbit and what their cards say
- `src/lib/fleet.ts`: the spacecraft and the orbits they're assigned
- `src/lib/stage.ts`: canvas/context plumbing shared by the pieces
- `src/routes/(options)/1`–`5`: the five design explorations (noindex), ←/→ to step through
- `static/og.png` is a capture of the page at 1200×630
- `static/hand/*.json`: 115 handwritten titles pre-generated with [calligrapher.ai](https://www.calligrapher.ai/) (`scripts/generate-handwriting.mjs`, then hand-curated and packed by `scripts/pack-handwriting.mjs`); the page writes one on at random per visit
