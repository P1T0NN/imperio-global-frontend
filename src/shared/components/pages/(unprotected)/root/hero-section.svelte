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
	class="relative min-h-svh min-w-0 overflow-x-clip border-b border-border bg-linear-to-br from-background from-50% via-background to-primary/6"
	aria-labelledby="hero-heading"
>
	{#if show}
		<div
			class="flex min-h-svh w-full min-w-0 flex-col sm:flex-row sm:items-stretch"
		>
			<div
				class="relative z-10 flex min-w-0 flex-col justify-start gap-8 px-6 py-20 sm:flex-none sm:basis-[46%] sm:px-6 sm:py-14 md:basis-[44%] md:py-16 lg:basis-[40%] lg:shrink-0 lg:px-10 lg:pb-0 lg:pl-[max(2.5rem,calc((100vw-80rem)/2))] lg:pr-8 lg:pt-[12svh] lg:py-20 min-[1224px]:basis-[40.5%] min-[1424px]:basis-[41%] min-[1624px]:basis-[41.5%] min-[1824px]:basis-[42%] max-lg:gap-6 max-lg:px-5 max-lg:py-14 max-lg:sm:gap-8 max-lg:sm:px-8 max-lg:sm:py-16 max-lg:md:px-10 max-lg:md:py-20"
			>
				<div class="space-y-6 max-lg:space-y-5 max-lg:sm:space-y-6">
					<h1
						id="hero-heading"
						class="text-6xl font-semibold tracking-tight text-foreground sm:text-7xl lg:text-8xl min-[1536px]:text-9xl leading-[1.05] max-[480px]:text-5xl"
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
						class="max-w-xl border-l-2 border-primary/45 pl-4 text-lg leading-relaxed text-pretty text-foreground/80 sm:text-xl max-lg:pl-3 max-lg:text-base max-lg:sm:pl-4 max-lg:sm:text-lg max-lg:md:text-xl"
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
				class="hero-visual relative min-h-[70vw] w-full min-w-0 sm:min-h-0 sm:flex-1 lg:absolute lg:left-[40%] lg:right-[-15%] lg:top-0 lg:min-h-0 lg:w-auto min-[1224px]:left-[40.5%] min-[1224px]:right-[-14.5%] min-[1424px]:left-[41%] min-[1424px]:right-[-14%] min-[1624px]:left-[41.5%] min-[1624px]:right-[-13%] min-[1824px]:left-[42%] min-[1824px]:right-[-12%]"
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

<style>
	/* ===== PHONES: ≤479px ===== */
	@media (max-width: 479px) {
		:global(#hero .hero-visual) {
			width: 100%;
			max-width: none;
			margin-inline: 0;
			overflow: hidden;
			min-height: clamp(19rem, 88vw, 34rem);
			max-height: min(65vh, 42rem);
		}
		:global(#hero .hero-visual img) {
			object-position: center bottom;
			transform: scale(1.38);
			transform-origin: center bottom;
		}
	}

	/* ===== PHONES: 480–639px ===== */
	@media (min-width: 480px) and (max-width: 639px) {
		:global(#hero .hero-visual) {
			width: 100%;
			max-width: none;
			margin-inline: 0;
			overflow: hidden;
			min-height: clamp(18rem, 72vw, 32rem);
			max-height: min(60vh, 40rem);
		}
		:global(#hero .hero-visual img) {
			object-position: center bottom;
			transform: scale(1.28);
			transform-origin: center bottom;
		}
	}

	/* ===== BRIDGE: 640–643px (sm row but keep phone framing) ===== */
	@media (min-width: 640px) and (max-width: 643px) {
		:global(#hero) {
			overflow-x: clip;
		}
		:global(#hero .hero-visual) {
			align-self: center;
			min-height: clamp(17rem, 78vw, 30rem);
			max-height: min(58vh, 38rem);
			overflow: hidden;
		}
		:global(#hero .hero-visual img) {
			object-position: center bottom;
			transform: scale(1.28);
			transform-origin: center bottom;
		}
	}

	/* ===== TABLETS: 644–799px ===== */
	@media (min-width: 644px) and (max-width: 799px) {
		:global(#hero) {
			overflow-x: clip;
		}
		:global(#hero .hero-visual) {
			align-self: stretch;
			min-height: min(88svh, 40rem);
			max-width: none;
			margin-right: clamp(-3.5rem, -1.5rem - 4vw, -2rem);
			width: calc(100% + clamp(2rem, 1.5rem + 4vw, 3.5rem));
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			object-position: center 42%;
			transform: scale(1.1);
			transform-origin: center center;
		}
	}

	/* ===== TABLETS: 800–1023px ===== */
	@media (min-width: 800px) and (max-width: 1023px) {
		:global(#hero) {
			overflow-x: clip;
		}
		:global(#hero .hero-visual) {
			align-self: stretch;
			min-height: min(90svh, 44rem);
			max-width: none;
			margin-right: clamp(-3.5rem, -1.5rem - 4vw, -2rem);
			width: calc(100% + clamp(2rem, 1.5rem + 4vw, 3.5rem));
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			object-position: center 27%;
			transform: scale(1.1);
			transform-origin: center center;
		}
	}

	/* ===== NARROW DESKTOP: 1024–1326px (heading 7xl, not 8xl) ===== */
	@media (min-width: 1024px) and (max-width: 1326px) {
		:global(#hero-heading) {
			font-size: 4.5rem !important;
			line-height: 1;
		}
		:global(#hero .hero-visual) {
			height: 140svh;
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			transform-origin: top center;
			transform: scale(1.13);
			object-position: center 8%;
		}
	}

	/* ===== DESKTOP: 1327–1223px ===== */
	@media (min-width: 1327px) and (max-width: 1423px) {
		:global(#hero .hero-visual) {
			height: 140svh;
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			transform-origin: top center;
			transform: scale(1.1);
			object-position: center top;
		}
	}

	/* ===== DESKTOP: 1424–1623px ===== */
	@media (min-width: 1424px) and (max-width: 1623px) {
		:global(#hero .hero-visual) {
			height: 140svh;
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			transform-origin: top center;
			transform: scale(1.07);
			object-position: center top;
		}
	}

	/* ===== WIDE: 1624–1823px ===== */
	@media (min-width: 1624px) and (max-width: 1823px) {
		:global(#hero .hero-visual) {
			height: 140svh;
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			transform-origin: top center;
			transform: scale(1.04);
			object-position: center top;
		}
	}

	/* ===== ULTRA-WIDE: 1824px+ ===== */
	@media (min-width: 1824px) {
		:global(#hero .hero-visual) {
			height: 140svh;
			overflow: visible;
		}
		:global(#hero .hero-visual img) {
			transform-origin: top center;
			transform: scale(1);
			object-position: center top;
		}
	}
</style>
