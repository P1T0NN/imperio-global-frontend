<script lang="ts">
	// COMPONENTS
	import QualityImage from '@/shared/components/ui/quality-image/quality-image.svelte';

	// DATA
	import { testimonialsData } from '@/shared/data/testimonialsData';

	let { visible }: { visible: boolean } = $props();
</script>

{#each testimonialsData as t, i (i)}
	<li
		class="list-none opacity-0 translate-y-6 transition-[opacity,transform] duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none [&.is-revealed]:translate-y-0 [&.is-revealed]:opacity-100"
		class:is-revealed={visible}
		style="transition-delay: {80 + i * 140}ms"
	>
		<div
			class="h-px bg-linear-to-r from-primary/30 via-primary/10 to-transparent"
			aria-hidden="true"
		></div>

		<figure
			class="m-0 flex flex-col gap-7 py-[clamp(2rem,4.5vw,3rem)] min-[820px]:flex-row min-[820px]:items-center min-[820px]:gap-[clamp(3rem,6vw,6rem)]"
		>
			<blockquote
				class="m-0 min-w-0 flex-1 border-l-2 border-primary/55 pl-6 text-background [&_p]:m-0 [&_p]:text-pretty [&_p]:text-[clamp(1.125rem,2.4vw,1.6rem)] [&_p]:leading-[1.55] [&_p]:font-normal [&_p]:tracking-tight [&_p+p]:mt-4"
			>
				{#each t.quote.split('\n\n') as paragraph, pi (pi)}
					<p>{paragraph}</p>
				{/each}
			</blockquote>

			<figcaption
				class="flex w-56 max-[819px]:w-auto shrink-0 items-center gap-4"
			>
				<QualityImage
					src={t.image}
					alt=""
					loading="lazy"
					decoding="async"
					class="size-12 shrink-0 rounded-full border border-primary/40 object-cover"
				/>
				<span
					class="text-[0.9375rem] leading-tight font-semibold tracking-tight text-background"
				>
					{t.name}
				</span>
			</figcaption>
		</figure>
	</li>
{/each}