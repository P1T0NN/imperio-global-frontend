<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';

	// CONFIG
	import { PAIN_POINT_1_IMAGE, PAIN_POINT_2_IMAGE } from '@/shared/constants';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';
	import { Separator } from '@/shared/components/ui/separator';

	// DATA
	import PainPointSectionItem from './pain-point-section-item.svelte';

	let painPointsVisible = $state(false);
	let reduceMotion = $state(false);
	let painPointsSection: HTMLElement | undefined = $state();

	onMount(() => {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		const reveal = () => {
			painPointsVisible = true;
		};

		if (reduceMotion) {
			reveal();
			return;
		}

		const el = painPointsSection;
		if (!el) {
			reveal();
			return;
		}

		return useIntersectionObserver(el, reveal, { threshold: 0.2 });
	});
</script>

<section
	bind:this={painPointsSection}
	id="pain-points"
	class="relative overflow-hidden border-b border-background/10 bg-foreground py-20 sm:py-28"
	aria-labelledby="pain-points-heading"
>
	<!-- BACKGROUND (full bleed, already has 80% dark overlay so detail doesn't matter much)
		Best: an everyday relatable scene — someone on their phone scrolling jobs,
		sitting at a dull desk, or just a blurred city street.
		It just needs mood/texture, not clarity. Even a teammate photo works fine here
		since it'll be barely visible under the overlay. -->
	<QualityImage
		src={PAIN_POINT_1_IMAGE}
		alt=""
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-40"
		loading="lazy"
		decoding="async"
	/>
	<div class="absolute inset-0 z-1 bg-foreground/80" aria-hidden="true"></div>

	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<h2
			id="pain-points-heading"
			class="relative z-10 mb-10 text-center text-3xl font-semibold tracking-tight text-balance text-background sm:mb-12 sm:text-4xl"
		>
			Sound familiar?
		</h2>

		<div
			class="relative mx-auto w-full max-w-4xl overflow-hidden pb-0 min-h-[min(36vh,18rem)] sm:min-h-80 lg:max-w-5xl lg:min-h-88 lg:pb-1"
			role="list"
			aria-label="Reasons this might sound familiar"
		>
			{#if painPointsVisible}
				<PainPointSectionItem reduceMotion={reduceMotion} />
			{/if}
		</div>

		<div
			class="relative z-10 mx-auto -mt-10 max-w-3xl space-y-2 pt-2 text-center sm:-mt-12 sm:space-y-3 sm:pt-3"
		>
			<Separator decorative class="bg-background/10" />
			<p class="text-xl font-semibold tracking-tight text-background sm:text-2xl">
				That's exactly <span class="font-bold text-primary">who we're looking for</span>.
			</p>
			<p class="text-lg leading-relaxed text-background sm:text-xl">
				We built this for people who
				<span class="font-bold text-primary">want more — and are done waiting for permission to go get it</span>.
			</p>
			<p class="text-sm leading-relaxed text-background/50 sm:text-base">
				No experience needed. Full training. Real field sales &amp; marketing careers.
			</p>
		</div>

		<!-- CLOSING FIGURE (aspect 2/1, taller max-height — below the "who we're looking for" copy)
			Best: the most energetic team photo you have — smiling, confident, 
			maybe outdoors or at an event. This sits right above the fold break
			so it's the emotional payoff after all the pain point copy.
			This is the "that could be you" moment. Make it count. -->
		<figure class="mt-12 overflow-hidden rounded-lg border border-background/10 sm:mt-14">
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