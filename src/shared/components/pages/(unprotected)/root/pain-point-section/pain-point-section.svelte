<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';

	// CONFIG
	import { PAIN_POINT_1_IMAGE, PAIN_POINT_2_IMAGE } from '@/shared/constants';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';

	// DATA
	import PainPointSectionItem from './pain-point-section-item.svelte';

	let painPointsVisible = $state(false);
	let reduceMotion = $state(false);
	let scatterLayout = $state(false);
	let painPointsSection: HTMLElement | undefined = $state();

	onMount(() => {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const mqScatter = window.matchMedia('(min-width: 860px)');
		scatterLayout = mqScatter.matches;
		const onScatterChange = () => { scatterLayout = mqScatter.matches; };
		mqScatter.addEventListener('change', onScatterChange);

		const reveal = () => { painPointsVisible = true; };
		const cleanupScatter = () => mqScatter.removeEventListener('change', onScatterChange);

		if (reduceMotion) { reveal(); return cleanupScatter; }

		const el = painPointsSection;
		if (!el) { reveal(); return cleanupScatter; }

		const cleanupObserver = useIntersectionObserver(el, reveal, { threshold: 0.15 });
		return () => { cleanupScatter(); cleanupObserver(); };
	});
</script>

<section
	bind:this={painPointsSection}
	id="pain-points"
	class="pain-points-section relative overflow-hidden border-b border-white/5 bg-foreground py-24 sm:py-32"
	aria-labelledby="pain-points-heading"
>
	<!-- Background image -->
	<QualityImage
		src={PAIN_POINT_1_IMAGE}
		alt=""
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-20"
		loading="lazy"
		decoding="async"
	/>
	<!-- Gradient overlay — darkest at top, softens at bottom so CTA section breathes -->
	<div class="absolute inset-0 z-1 bg-linear-to-b from-foreground/95 via-foreground/85 to-foreground/92" aria-hidden="true"></div>
	<!-- Subtle noise grain for texture -->
	<div class="grain-overlay absolute inset-0 z-2 opacity-[0.035]" aria-hidden="true"></div>

	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

		<!-- Heading -->
		<div class="mb-14 text-center sm:mb-16">
			<p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary/70">Be honest</p>
			<h2
				id="pain-points-heading"
				class="text-4xl font-bold tracking-tight text-balance text-background sm:text-5xl lg:text-6xl"
			>
				Sound familiar?
			</h2>
		</div>

		<!-- Cards scatter / stack -->
		<div
			class:scatter={scatterLayout}
			class="cards-container relative mx-auto w-full"
			role="list"
			aria-label="Reasons this might sound familiar"
		>
			{#if painPointsVisible}
				<PainPointSectionItem {reduceMotion} {scatterLayout} />
			{/if}
		</div>

		<!-- CTA block -->
		<div class="cta-block relative z-10 mx-auto mt-16 max-w-2xl text-center sm:mt-20">
			<!-- Orange glowing rule -->
			<div class="glow-rule mx-auto mb-8 h-px w-24 bg-primary" aria-hidden="true"></div>

			<p class="text-2xl font-bold tracking-tight text-balance text-background sm:text-3xl">
				That's exactly <span class="text-primary">who we're looking for</span>.
			</p>
			<p class="mt-4 text-lg leading-relaxed text-background/75 sm:text-xl">
				We built this for people who
				<span class="font-semibold text-primary">want more — and are done waiting for permission to go get it</span>.
			</p>
			<p class="mt-5 text-sm text-background/35 sm:text-base">
				No experience needed. Full training. Real careers in direct marketing and face-to-face brand work.
			</p>
		</div>

		<!-- Team photo payoff -->
		<figure class="mt-16 overflow-hidden rounded-xl border border-white/10 shadow-2xl sm:mt-20">
			<QualityImage
				src={PAIN_POINT_2_IMAGE}
				alt=""
				aria-hidden="true"
				class="aspect-2/1 max-h-72 w-full object-cover object-[50%_38%] sm:max-h-96"
				loading="lazy"
				decoding="async"
			/>
		</figure>
	</div>
</section>

<style>
	/* Grain overlay using SVG turbulence filter */
	.grain-overlay {
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
		background-repeat: repeat;
		background-size: 180px 180px;
		pointer-events: none;
	}

	/* Scatter layout container gives the positioned children room */
	.cards-container.scatter {
		min-height: 340px;
		max-width: 900px;
	}

	@media (min-width: 1024px) {
		.cards-container.scatter {
			min-height: 380px;
			max-width: 1060px;
		}
	}

	/* Stacked (mobile) layout */
	.cards-container:not(.scatter) {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 540px;
	}

	/* Glowing orange rule */
	.glow-rule {
		box-shadow: 0 0 18px 4px color-mix(in oklch, var(--primary) 60%, transparent);
	}
</style>
