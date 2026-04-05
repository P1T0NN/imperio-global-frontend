<script lang="ts">
	import { backOut } from 'svelte/easing';
	import { scale } from 'svelte/transition';

	import { painPointsData } from '@/shared/data/painPointsData';
	import { cn } from '@/shared/utils/utils';

	let {
		reduceMotion,
		scatterLayout,
	}: {
		reduceMotion: boolean;
		scatterLayout: boolean;
	} = $props();

	/*
	 * Choreographed scatter positions — diagonal arc from top-left to bottom-right.
	 * Each card is deliberately placed so reading order flows naturally.
	 * Rotations alternate direction to feel organic but intentional.
	 *
	 * Positions are designed for a ~900px wide container (max-w-[900px]).
	 * Adjust top/left/right values if your container width differs.
	 *
	 * Layout map (6 cards):
	 *   [0] top-left        [1] top-center-left
	 *   [2] mid-left        [3] mid-center
	 *   [4] mid-right       [5] bottom-right
	 */
	const positions = [
		{ top: '0px',    left: '2%',    right: 'auto', maxW: '230px', rotate: -2.5, size: 'sm' },
		{ top: '30px',   left: '22%',   right: 'auto', maxW: '260px', rotate:  1.8, size: 'md' },
		{ top: '110px',  left: '0%',    right: 'auto', maxW: '240px', rotate: -1.2, size: 'sm' },
		{ top: '130px',  left: '32%',   right: 'auto', maxW: '280px', rotate:  2.2, size: 'lg' },
		{ top: '20px',   left: 'auto',  right: '2%',   maxW: '250px', rotate: -1.8, size: 'md' },
		{ top: '145px',  left: 'auto',  right: '0%',   maxW: '240px', rotate:  1.4, size: 'sm' },
	] as const;

	function cardIntro(i: number) {
		if (reduceMotion) {
			return { duration: 0, delay: 0, start: 1, opacity: 1 };
		}
		return {
			start: 0.82,
			opacity: 0,
			duration: 560,
			delay: 80 + i * 110,
			easing: backOut,
		};
	}

	// Fallback if data has more/fewer items than positions array
	function getPos(i: number) {
		return positions[i % positions.length];
	}
</script>

{#each painPointsData as painPoint, i (i)}
	{@const pos = getPos(i)}
	<div
		class={cn(
			'origin-top',
			scatterLayout ? 'absolute' : 'relative mx-auto w-full',
		)}
		style:z-index={scatterLayout ? i + 1 : undefined}
		style:top={scatterLayout ? pos.top : undefined}
		style:left={scatterLayout ? pos.left : undefined}
		style:right={scatterLayout ? pos.right : undefined}
		style:max-width={scatterLayout ? pos.maxW : undefined}
		in:scale|global={cardIntro(i)}
		role="listitem"
	>
		<!-- Pin dot -->
		{#if scatterLayout}
			<div
				class="pin-dot"
				aria-hidden="true"
			></div>
		{/if}

		<div
			class={cn(
				'card-body',
				pos.size === 'lg' && 'text-base sm:text-lg',
				pos.size === 'md' && 'text-sm sm:text-base',
				pos.size === 'sm' && 'text-sm',
			)}
			style:transform={scatterLayout ? `rotate(${pos.rotate}deg)` : undefined}
		>
			{painPoint.text}
		</div>
	</div>
{/each}

<style>
	/* Pin dot — sits above the card, centred horizontally */
	.pin-dot {
		position: absolute;
		top: -8px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 10;
		width: 10px;
		height: 10px;
		border-radius: 9999px;
		background: var(--primary);
		box-shadow:
			0 0 0 2px color-mix(in oklch, var(--primary) 30%, transparent),
			0 2px 6px rgba(0, 0, 0, 0.5);
	}

	/* Card body — paper-like, solid, readable */
	.card-body {
		position: relative;
		padding: 0.875rem 1.125rem;
		border-radius: 0.5rem;

		/* Solid enough to read clearly against the dark bg */
		background: color-mix(in oklch, var(--background) 13%, transparent);
		border: 1px solid color-mix(in oklch, var(--background) 22%, transparent);

		/* Paper-shadow effect */
		box-shadow:
			0 2px 4px rgba(0, 0, 0, 0.35),
			0 8px 24px rgba(0, 0, 0, 0.28),
			inset 0 1px 0 color-mix(in oklch, var(--background) 8%, transparent);

		/* Slight warm tint to feel paper-like without clashing */
		backdrop-filter: blur(10px) saturate(1.1);

		color: var(--background);
		line-height: 1.5;
		font-weight: 500;
		letter-spacing: -0.01em;

		/* Subtle paper texture via gradient */
		background-image:
			linear-gradient(
				135deg,
				color-mix(in oklch, var(--background) 16%, transparent) 0%,
				color-mix(in oklch, var(--background) 10%, transparent) 100%
			);
	}

	/* Hover lift — only in scatter mode (pointer devices) */
	@media (hover: hover) {
		.card-body:hover {
			box-shadow:
				0 4px 8px rgba(0, 0, 0, 0.4),
				0 16px 40px rgba(0, 0, 0, 0.32),
				inset 0 1px 0 color-mix(in oklch, var(--background) 10%, transparent);
			transform: translateY(-2px) rotate(0deg) !important;
			transition: transform 0.25s ease, box-shadow 0.25s ease;
			border-color: color-mix(in oklch, var(--primary) 40%, transparent);
		}
	}

	/* Mobile stacked cards — no rotation, full width, higher contrast */
	:global(.cards-container:not(.scatter)) .card-body {
		background-image:
			linear-gradient(
				135deg,
				color-mix(in oklch, var(--background) 18%, transparent) 0%,
				color-mix(in oklch, var(--background) 12%, transparent) 100%
			);
		border-color: color-mix(in oklch, var(--background) 28%, transparent);
	}
</style>