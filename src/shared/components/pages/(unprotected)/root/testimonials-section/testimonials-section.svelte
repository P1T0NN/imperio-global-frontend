<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import TestimonialsSectionItem from './testimonials-section-item.svelte';

	let sectionEl: HTMLElement | undefined = $state();
	let visible = $state(false);

	onMount(() => {
		const reveal = () => {
			visible = true;
		};

		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reduced) {
			reveal();
			return;
		}

		const el = sectionEl;
		if (!el) {
			reveal();
			return;
		}

		return useIntersectionObserver(el, reveal, { threshold: 0.06 });
	});
</script>

<section
	bind:this={sectionEl}
	id="testimonials"
	class="relative overflow-hidden border-b border-background/10 bg-foreground pt-[clamp(4rem,10vw,7rem)] pb-[clamp(4rem,10vw,7rem)] font-sans text-background dark:text-foreground"
	aria-labelledby="testimonials-heading"
>
	<div class="grain pointer-events-none absolute inset-0 z-0" aria-hidden="true"></div>

	<span
		class="pointer-events-none absolute top-[-0.1em] right-[-0.05em] z-0 select-none text-[clamp(14rem,30vw,26rem)] leading-none font-bold tracking-tighter text-primary/10"
		aria-hidden="true"
		>"</span>

	<div class="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-10">
		<header class="mb-[clamp(3rem,7vw,5rem)]">
			<p class="mb-5 text-[0.6875rem] font-semibold tracking-[0.22em] text-primary uppercase">
				In their words
			</p>
			<h2
				id="testimonials-heading"
				class="m-0 text-balance text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-background"
			>
				Everyone here started<br />
				<em class="font-medium text-primary italic">where you are.</em>
			</h2>
		</header>

		<ol class="m-0 flex list-none flex-col p-0">
			<TestimonialsSectionItem {visible} />

			<li class="list-none" aria-hidden="true">
				<div
					class="h-px bg-linear-to-r from-primary/30 via-primary/10 to-transparent"
				></div>
			</li>
		</ol>
	</div>
</section>

<style>
	/* SVG noise texture — impractical as a Tailwind arbitrary (long data URL + filter) */
	.grain {
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
		background-size: 180px 180px;
		opacity: 0.03;
	}
</style>