<script lang="ts">
	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';
</script>

<section
	id="hero"
	class="relative min-h-screen overflow-hidden border-b border-border bg-background"
	aria-labelledby="hero-heading"
>
	<div
		class="pointer-events-none absolute inset-0 bg-linear-to-br from-background via-muted/25 to-background"
		aria-hidden="true"
	></div>

	<div class="relative flex min-h-screen flex-col lg:flex-row">
		<div
			class="flex flex-col justify-center gap-8 px-4 py-16 sm:px-6 lg:w-1/2 lg:py-24 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2))]"
		>
			<div class="hero-reveal max-w-xl space-y-6">
				<p
					class="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase"
				>
					<span class="h-px w-10 bg-primary" aria-hidden="true"></span>
					Imperio Global · Sales &amp; Marketing
				</p>

				<h1
					id="hero-heading"
					class="text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl"
				>
					Start with Zero Experience. Leave with a Career.
				</h1>

				<p class="text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
					We train you in field sales and brand representation — so you can earn fast and grow for
					real.
				</p>
			</div>

			<div class="hero-reveal hero-reveal-delay-90 flex flex-col gap-4 sm:flex-row sm:items-center">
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

			<p class="hero-reveal hero-reveal-delay-160 max-w-md text-sm text-muted-foreground">
				No experience needed — full training. Join a team that invests in your next chapter.
			</p>
		</div>

		<div class="hero-reveal hero-reveal-delay-50 relative min-h-80 lg:w-1/2">
			<QualityImage
				src="/root/hero-image.jpg"
				alt="Confident Imperio Global team in the field"
				class="absolute inset-0 h-full w-full object-cover object-[80%_center]"
				width={960}
				height={1200}
				loading="eager"
				fetchpriority="high"
			/>
		</div>
	</div>
</section>

<style>
	@keyframes hero-reveal {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.hero-reveal {
		opacity: 0;
		animation: hero-reveal 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
		animation-delay: 0ms;
	}

	.hero-reveal-delay-50 {
		animation-delay: 50ms;
	}

	.hero-reveal-delay-90 {
		animation-delay: 90ms;
	}

	.hero-reveal-delay-160 {
		animation-delay: 160ms;
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-reveal {
			opacity: 1;
			transform: none;
			animation: none;
		}
	}
</style>
