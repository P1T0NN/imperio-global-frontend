<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';

	// CONFIG
	import { HOW_IT_WORKS_1_IMAGE, HOW_IT_WORKS_2_IMAGE } from '@/shared/constants';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';
	import HowItWorksSectionItem from './how-it-works-section-item.svelte';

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

		return useIntersectionObserver(el, reveal, { threshold: 0.08 });
	});
</script>

<section
	bind:this={sectionEl}
	id="how-it-works"
	class="relative overflow-hidden border-b border-background/10 bg-foreground pt-[clamp(4rem,10vw,7rem)] pb-[clamp(3.5rem,8vw,6rem)] font-sans text-background dark:text-foreground"
	aria-labelledby="hiw-heading"
>
	<div class="grain pointer-events-none absolute inset-0 z-0" aria-hidden="true"></div>

	<div class="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
		<header class="mb-[clamp(3rem,7vw,5rem)]">
			<p class="mb-5 text-[0.6875rem] font-semibold tracking-[0.22em] text-primary uppercase">
				The process
			</p>
			<h2
				id="hiw-heading"
				class="m-0 text-balance text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-background dark:text-foreground"
			>
				Three steps.<br />
				<em class="font-medium text-primary italic">That's all it takes.</em>
			</h2>
		</header>

		<!-- BANNER (aspect-[21/9], wide cinematic crop needed)
		Best: a wide team shot — group of reps in a morning meeting,
		whiteboard session, or standing outside the office before heading out.
		"This is what day one looks like." energy. -->
		<figure class="mb-[clamp(2rem,5vw,3.5rem)] overflow-hidden rounded-lg border border-background/10 dark:border-foreground/10">
			<QualityImage
				src={HOW_IT_WORKS_1_IMAGE}
				alt=""
				aria-hidden="true"
				class="aspect-21/9 w-full object-cover object-[50%_30%]"
				loading="lazy"
				decoding="async"
			/>
		</figure>

		<div
			class="group/tl relative"
			class:visible
			aria-label="How it works"
		>
			<div
				class="pointer-events-none absolute top-1/2 right-0 left-0 z-0 hidden h-px -translate-y-1/2 min-[720px]:block"
				aria-hidden="true"
			>
				<div
					class="h-px w-full origin-left scale-x-0 bg-linear-to-r from-transparent via-primary/30 to-transparent transition-transform delay-150 duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-[.visible]/tl:scale-x-100"
				></div>
			</div>

			<ol class="relative z-10 m-0 flex list-none flex-col gap-0 p-0 min-[720px]:grid min-[720px]:grid-cols-3 min-[720px]:items-stretch min-[720px]:gap-x-8 lg:gap-x-12">
				<HowItWorksSectionItem {visible} />
			</ol>
		</div>

		<!-- FOOTER STRIP (aspect-[3/1], max-h-52 — very wide and shallow)
			Best: a candid field shot — rep at a door, walking a street,
			or shaking hands with a customer. Action over posed.
			If nothing fits the crop, a blurred/zoomed team celebration works too. -->
		<figure
			class="mt-[clamp(1.75rem,4vw,2.75rem)] overflow-hidden rounded-lg border border-background/10 dark:border-foreground/10"
		>
			<QualityImage
				src={HOW_IT_WORKS_2_IMAGE}
				alt=""
				aria-hidden="true"
				class="aspect-3/1 max-h-52 w-full object-cover object-[50%_15%] sm:max-h-60"
				loading="lazy"
				decoding="async"
			/>
		</figure>

		<footer
			class="mt-[clamp(2.5rem,6vw,4rem)] flex flex-col items-start gap-5 opacity-0 translate-y-3.5 transition-[opacity,transform] delay-600 duration-550 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:flex-row sm:items-center sm:justify-between [&.visible]:translate-y-0 [&.visible]:opacity-100"
			class:visible
		>
			<p
				class="m-0 text-[0.8125rem] font-medium tracking-[0.06em] text-background/30 uppercase dark:text-foreground/50"
			>
				No experience required. Just the drive.
			</p>

			<Button
				href="#contact"
				class="h-auto rounded-sm px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase"
			>
				Apply Now →
			</Button>
		</footer>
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
