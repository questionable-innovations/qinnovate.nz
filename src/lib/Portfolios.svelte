<script lang="ts">
	import { craftFor } from './fleet';
	import { PORTFOLIOS } from './portfolios';

	let {
		grounded = false,
		lost = false
	}: {
		/** no scene to fly in: list them instead */
		grounded?: boolean;
		/** fade out with the rest of the page */
		lost?: boolean;
	} = $props();

	const CARD = 288;
	const CARD_H = 220;
	const EDGE = 12;
	/** how far the card reaches past the craft's centre, lining its text up with the craft */
	const LIP = 32;

	let flying = $state(false);
	let active = $state(-1);
	let keyboard = false;
	const items: HTMLElement[] = [];
	const shown = PORTFOLIOS.map(() => 0);

	const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

	/** the satellite being looked at, or -1 */
	export const held = () => active;

	/** every frame: where satellite i is in CSS px, how visible, and its heading on screen */
	export const place = (i: number, x: number, y: number, visible: number, heading: number) => {
		const el = items[i];
		if (!el) return;
		flying = true;
		const open = active === i;
		// tabbing to one that is behind the planet or off screen brings it into view
		if (open && keyboard) {
			visible = 1;
			x = clamp(x, LIP + EDGE, innerWidth - LIP - EDGE);
			y = clamp(y, LIP + EDGE, innerHeight - LIP - EDGE);
		}
		shown[i] += (visible - shown[i]) * 0.12;
		el.style.opacity = shown[i].toFixed(3);
		el.style.pointerEvents = visible > 0.5 ? 'auto' : 'none';
		el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
		el.style.setProperty('--heading', `${heading.toFixed(3)}rad`);
		// choose a side before it opens and keep it, so the card never jumps under the pointer
		if (!open) {
			const width = Math.min(CARD, innerWidth - 2 * EDGE);
			const left = x > innerWidth - Math.min(width, 190);
			el.classList.toggle('left', left);
			el.classList.toggle('up', y + CARD_H > innerHeight);
			const start = left ? x + LIP - width : x - LIP;
			el.style.setProperty('--nudge', `${(clamp(start, EDGE, innerWidth - EDGE - width) - start).toFixed(1)}px`);
		}
	};

	// the scene can give up after it has started: drop whatever flight left behind
	$effect(() => {
		if (!grounded) return;
		flying = false;
		for (const el of items) {
			el.removeAttribute('style');
			el.classList.remove('left');
		}
	});

	const close = () => {
		active = -1;
		keyboard = false;
	};
	const onFocus = (e: FocusEvent, i: number) => {
		if (!(e.currentTarget as Element).matches(':focus-visible')) return;
		active = i;
		keyboard = true;
	};
	let touched = false;
	const onClick = (e: MouseEvent, i: number) => {
		// no hover on touch: the first tap opens the card, the second follows the link
		if (touched && active !== i) {
			e.preventDefault();
			active = i;
			keyboard = false;
		}
		touched = false;
	};
</script>

<svelte:window
	onpointerdown={(e) => {
		if (!(e.target as Element).closest?.('.portfolios a')) close();
	}}
	onkeydown={(e) => e.key === 'Escape' && close()}
/>

<nav class="portfolios" class:flying class:grounded class:lost class:open={active >= 0} aria-label="Portfolios">
	<ul>
		{#each PORTFOLIOS as p, i (p.url)}
			<li class:active={active === i} class:up={grounded} bind:this={items[i]}>
				<a
					href={p.url}
					rel="noopener"
					draggable="false"
					onpointerenter={(e) => {
						if (e.pointerType === 'touch') return;
						active = i;
						keyboard = false;
					}}
					onpointerleave={(e) => e.pointerType !== 'touch' && close()}
					onpointerdown={(e) => (touched = e.pointerType === 'touch')}
					onfocus={(e) => onFocus(e, i)}
					onblur={close}
					onclick={(e) => onClick(e, i)}
				>
					<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d={craftFor(i, p.craft)} /></svg>
					<span class="name">{p.name}</span>
					<span class="card">
						<span>{p.about}</span>
						<span class="work">{p.work.join(', ')}</span>
						<span class="url">{new URL(p.url).host}<span aria-hidden="true">↗</span></span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	nav {
		position: fixed;
		inset: 0;
		pointer-events: none;
		visibility: hidden;
		font: 400 0.8125rem / 1.5 ui-monospace, 'Cascadia Mono', Menlo, Consolas, monospace;
		transition: opacity 0.6s;
	}
	nav.flying,
	nav.grounded {
		visibility: visible;
	}
	nav.open {
		z-index: 1;
	}
	nav.lost {
		opacity: 0;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		position: absolute;
		top: 0;
		left: 0;
		opacity: 0;
	}
	li.active {
		z-index: 1;
	}

	a {
		position: absolute;
		pointer-events: inherit;
		color: #e9eaf1;
		text-decoration: none;
		outline: none;
		-webkit-tap-highlight-color: transparent;
	}

	/* the craft sits on the origin, with a finger-sized target around it */
	svg {
		position: absolute;
		z-index: 1;
		top: -22px;
		left: -22px;
		box-sizing: border-box;
		width: 44px;
		height: 44px;
		padding: 10px;
		overflow: visible;
	}
	path {
		transform: rotate(var(--heading, 0rad));
		fill: #0e1117;
		stroke: currentColor;
		stroke-width: 1.25;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.name {
		position: absolute;
		z-index: 1;
		top: 0;
		left: 14px;
		padding: 0.4rem 0.5rem;
		font-weight: 600;
		line-height: 1;
		white-space: nowrap;
		transform: translateY(-50%);
		text-shadow: 0 0 4px #0e1117, 0 0 4px #0e1117;
	}
	li:global(.left) .name {
		left: auto;
		right: 14px;
	}

	/* opens around the craft and its name, which stay put as its heading */
	.card {
		position: absolute;
		top: -22px;
		left: -32px;
		box-sizing: border-box;
		width: min(288px, 100vw - 24px);
		padding: 48px 20px 18px;
		display: flex;
		flex-direction: column;
		gap: 0.625rem;
		color: #c3c6d3;
		background: #0e1117;
		box-shadow: inset 0 0 0 1px #343846;
		border-radius: 3px;
		transform: translateX(var(--nudge, 0px));
		visibility: hidden;
		opacity: 0;
		clip-path: inset(0 0 60% 0);
		transition:
			opacity 0.15s,
			clip-path 0.28s cubic-bezier(0.2, 0.8, 0.2, 1),
			visibility 0s 0.15s;
	}
	li:global(.left) .card {
		left: auto;
		right: -32px;
	}
	li:global(.up) .card {
		top: auto;
		bottom: -22px;
		padding: 18px 20px 48px;
		clip-path: inset(60% 0 0 0);
	}
	li.active .card {
		visibility: visible;
		opacity: 1;
		clip-path: inset(0);
		transition-delay: 0s;
	}
	.work {
		color: #9297a8;
	}
	.url {
		color: #e9eaf1;
		text-decoration: underline;
		text-decoration-color: #696e82;
		text-underline-offset: 0.25em;
	}
	.url span {
		display: inline-block;
		margin-left: 0.4em;
	}
	a:focus-visible .card {
		box-shadow: inset 0 0 0 1px #e9eaf1;
	}

	/* no WebGL: a plain list over the still */
	nav.grounded ul {
		position: absolute;
		left: max(2.5rem, env(safe-area-inset-left));
		bottom: max(2.5rem, env(safe-area-inset-bottom));
		display: grid;
		gap: 44px;
	}
	nav.grounded li {
		position: relative;
		height: 0;
		opacity: 1;
	}
	nav.grounded a {
		pointer-events: auto;
	}

	@media (prefers-reduced-motion: reduce) {
		.card {
			clip-path: none !important;
			transition: none;
		}
	}
</style>
