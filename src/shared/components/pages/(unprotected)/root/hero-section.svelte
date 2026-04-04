<script lang="ts">
	// SVELTEKIT IMPORTS
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';

	// HOOKS
	import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';

	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';

	const headlineLines = [
		'Start with Zero',
		'Experience.',
		'Leave with a',
		'Career.',
	] as const;

	let show = $state(false);
	let heroSection: HTMLElement | undefined = $state();

	onMount(() => {
		const reveal = () => {
			show = true;
		};

		const el = heroSection;
		if (!el) {
			reveal();
			return;
		}

		return useIntersectionObserver(el, reveal, { threshold: 0.15 });
	});
</script>

<section
	bind:this={heroSection}
	id="hero"
	class="relative min-h-svh border-b border-border bg-linear-to-br from-background from-50% via-background to-primary/6"
	aria-labelledby="hero-heading"
>
	{#if show}
		<div class="flex min-h-svh w-full flex-col lg:flex-row">
			<div
				class="relative z-10 flex flex-col justify-start gap-8 px-6 py-20 sm:px-10 lg:basis-[42%] lg:shrink-0 lg:pb-0 lg:pl-[max(2.5rem,calc((100vw-80rem)/2))] lg:pr-8 lg:pt-[12svh]"
			>
				<div class="space-y-6">
					<h1
						id="hero-heading"
						class="text-6xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-7xl lg:text-8xl"
					>
						{#each headlineLines as line, i (line)}
							<span
								class="block whitespace-nowrap"
								in:fly|global={{
									x: i % 2 === 0 ? -48 : 48,
									y: 18,
									duration: 540,
									delay: 45 + i * 130,
									easing: cubicOut,
								}}
							>
								{line}
							</span>
						{/each}
					</h1>

					<p
						class="max-w-xl border-l-2 border-primary/45 pl-4 text-lg leading-relaxed text-pretty text-foreground/80 sm:text-xl"
						in:fade|global={{ duration: 480, delay: 520, easing: cubicOut }}
					>
						We train you in field sales and brand representation — so you can earn fast and grow for real.
					</p>
				</div>

				<div
					class="flex flex-col gap-3 sm:flex-row sm:items-center"
					in:fade|global={{ duration: 480, delay: 620, easing: cubicOut }}
				>
					<Button href="#contact" class="h-12 rounded-sm px-8 text-sm font-semibold">
						See If You Qualify
					</Button>

					<Button
						variant="outline"
						href="#how-it-works"
						class="h-12 rounded-sm px-8 text-sm font-semibold"
					>
						See how it works
					</Button>
				</div>
			</div>

			<div
				class="relative min-h-[70vw] lg:absolute lg:left-[42%] lg:right-[-12%] lg:top-0 lg:h-[140svh] lg:min-h-0"
				in:fly|global={{ x: 80, duration: 680, delay: 280, easing: cubicOut }}
			>
				<QualityImage
					src="/root/hero-image-transparent.webp"
					alt="Isometric NYC cityscape — Empire State Building, Chrysler Building, Times Square, and Brooklyn Bridge"
					class="absolute inset-0 h-full w-full object-contain object-center lg:object-top"
					width={960}
					height={1200}
					loading="eager"
					fetchpriority="high"
				/>
			</div>
		</div>
	{/if}
</section>
