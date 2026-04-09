<script lang="ts">
	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';

	// DATA
	import { opportunitiesData } from '@/shared/data/opportunitiesData';
</script>

<section
	id="opportunities"
	class="border-b border-border bg-background py-[clamp(4rem,10vw,7rem)]"
	aria-labelledby="opportunities-heading"
>
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<header class="mb-12 text-center sm:mb-14">
			<p class="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
				Join us
			</p>

			<h2
				id="opportunities-heading"
				class="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl"
			>
				Current Openings
			</h2>

			<p class="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
				We're growing—and fast. These roles focus on face-to-face marketing and high-impact consumer engagement.
			</p>
		</header>

		<ul class="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 sm:gap-8">
			{#each opportunitiesData as role (role.id)}
				<li
					class="flex flex-col rounded-lg border border-border bg-card/40 p-6 shadow-sm sm:p-8"
				>
					<h3 class="text-lg font-semibold text-foreground sm:text-xl">
						{role.title}
					</h3>
					<p class="mt-1 text-sm font-medium text-primary">{role.location}</p>
					<p class="mt-2 text-sm text-muted-foreground">{role.requirement}</p>
					<p class="mt-4 flex-1 text-sm leading-relaxed text-foreground/90 sm:text-base">
						{role.summary}
					</p>
					<p class="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase sm:text-sm">
						{role.growthPath}
					</p>
					<Button
						href="#contact"
						class="mt-6 h-11 w-full rounded-sm text-sm font-semibold sm:w-auto sm:self-start"
					>
						Apply now
					</Button>
				</li>
			{/each}
		</ul>

		<p class="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground sm:mt-12 sm:text-base">
			Not sure which role fits? Apply to any—we'll find the right spot for the right person.
		</p>

		<div class="mt-8 flex flex-col items-center gap-4 sm:mt-10">
			<a
				href="#contact"
				class="text-sm font-semibold text-primary underline-offset-4 hover:underline"
			>
				Sound like you? Apply now →
			</a>
			<Button
				href="#contact"
				class="h-12 min-w-48 rounded-sm px-10 text-sm font-semibold tracking-wide uppercase"
			>
				Apply now
			</Button>
		</div>
	</div>
</section>

