<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';
	import ValuePropositionSectionItem from './value-proposition-section-item.svelte';

	let sectionEl: HTMLElement | undefined = $state();
	let inView = $state(false);

	onMount(() => {
		const reveal = () => {
			inView = true;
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

		return useIntersectionObserver(el, reveal, { threshold: 0.12 });
	});
</script>

<section
	bind:this={sectionEl}
	id="value-proposition"
	class="relative overflow-hidden border-b border-background/10 bg-foreground pt-[clamp(4rem,10vw,7rem)] pb-[clamp(3rem,8vw,5rem)] font-sans text-background"
	aria-labelledby="value-proposition-heading"
>
	<div class="grain pointer-events-none absolute inset-0 z-0" aria-hidden="true"></div>

	<div class="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
		<header class="mb-[clamp(3rem,8vw,5rem)]">
			<p class="mb-5 text-[0.6875rem] font-semibold tracking-[0.22em] text-primary uppercase">
				From day one
			</p>
			<h2
				id="value-proposition-heading"
				class="m-0 text-balance text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-[1.1] tracking-tight text-background"
			>
				What you get<br />
				<em class="font-medium text-primary italic">from day one.</em>
			</h2>
		</header>

		<div class="flex flex-col">
			<ValuePropositionSectionItem {inView} />

			<div
				class="h-px bg-linear-to-r from-primary via-primary/35 to-transparent"
				aria-hidden="true"
			></div>
		</div>

		<footer
			class="mt-[clamp(2.5rem,6vw,4rem)] flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
		>
			<p
				class="m-0 text-[0.8125rem] font-medium tracking-[0.06em] text-background/30 uppercase"
			>
				Ready to see if you qualify?
			</p>
			
			<Button
				href="#contact"
				class="h-auto rounded-sm px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-primary-foreground uppercase transition-[filter,transform] duration-200 hover:translate-x-0.5 hover:brightness-110 motion-reduce:hover:translate-x-0"
			>
				Get in touch
			</Button>
		</footer>
	</div>
</section>

<style>
	/* SVG noise texture — impractical as a Tailwind arbitrary (long data URL + filter) */
	.grain {
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
		background-size: 180px 180px;
		opacity: 0.035;
	}
</style>