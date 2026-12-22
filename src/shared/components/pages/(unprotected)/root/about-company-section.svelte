<script lang="ts">
	// SVELTE IMPORTS
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';

	// CONFIG
	import { ABOUT_IMAGE } from '@/shared/constants';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';

	const aboutParagraphs = [
		'Imperio Global helps brands connect with people through direct, face-to-face marketing. We focus on measurable outcomes, strong client standards, and long-term growth for both our clients and our team.',
		'We exist to create meaningful customer connections through high-performance direct marketing while building real career pathways for ambitious people.',
		'Our aim is to become the go-to performance-based marketing partner in our markets, known for quality execution, leadership development, and consistent results.',
		'Day to day, we take responsibility for outcomes — not just activity. We improve through coaching, feedback, and deliberate practice. And we represent clients and customers with professionalism and respect.',
	] as const;

	let visible = $state(false);
	const reveal = () => {
		visible = true;
	};

	const observeSection = (node: HTMLElement) => {
		const reduced =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reduced) {
			reveal();
			return;
		}

		const cleanup = useIntersectionObserver(node, reveal, { threshold: 0.12 });
		if (!cleanup) return;

		return {
			destroy: cleanup,
		};
	};
</script>

<section
	use:observeSection
	id="about"
	class="border-b border-border bg-background py-12 sm:py-16 lg:py-24"
	aria-labelledby="about-company-heading"
>
	{#if visible}
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-0">
			<div class="grid items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
				<!-- Image slot (left on large screens) -->
				<div
					class="relative aspect-4/3 w-full overflow-hidden rounded-lg border border-border bg-muted/25 sm:aspect-5/4 lg:aspect-4/5"
					in:fly|global={{ x: -44, y: 12, duration: 560, easing: cubicOut }}
				>
					<QualityImage
						src={ABOUT_IMAGE}
						alt="Imperio Global team"
						class="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
						width={1280}
						height={1600}
						loading="lazy"
					/>
				</div>

				<!-- Copy (right on large screens) -->
				<div class="min-w-0">
					<h2
						id="about-company-heading"
						class="text-pretty text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
						in:fly|global={{ x: 34, y: 10, duration: 520, delay: 80, easing: cubicOut }}
					>
						About our company
					</h2>

					<div
						class="mt-5 max-w-prose space-y-4 text-base leading-7 text-muted-foreground sm:mt-7 sm:space-y-5 sm:text-[1.05rem] sm:leading-8 lg:mt-10"
					>
						{#each aboutParagraphs as paragraph, i (paragraph)}
							<p in:fade|global={{ duration: 420, delay: 160 + i * 100, easing: cubicOut }}>
								{paragraph}
							</p>
						{/each}
					</div>
				</div>
			</div>
		</div>
	{/if}
</section>
