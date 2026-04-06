<script lang="ts">
	import { onMount } from 'svelte';

	import { Separator } from '@/shared/components/ui/separator';

	type Stat =
		| {
				kind: 'count';
				countIdx: 0 | 1;
				suffix: string;
				line1: string;
				line2: string;
		  }
		| { kind: 'text'; headline: string; line1: string; line2: string };

	const stats: Stat[] = [
		{ kind: 'count', countIdx: 0, suffix: '+', line1: 'People', line2: 'placed' },
		{ kind: 'count', countIdx: 1, suffix: '+', line1: 'Markets', line2: 'reached' },
		{
			kind: 'text',
			headline: '95%',
			line1: 'of our team',
			line2: 'started with no experience'
		},
		{
			kind: 'text',
			headline: '3 Weeks',
			line1: 'to your first',
			line2: 'commission'
		},
		{
			kind: 'text',
			headline: '#1',
			line1: 'Rated training',
			line2: 'programme'
		}
	];

	let counts = $state<[number, number]>([0, 0]);

	onMount(() => {
		const el = document.getElementById('stats');
		const run = () => {
			const duration = 1400;
			const start = performance.now();
			const targets: [number, number] = [500, 12];
			function tick(now: number) {
				const t = Math.min(1, (now - start) / duration);
				const ease = 1 - (1 - t) ** 3;
				counts = [Math.round(targets[0] * ease), Math.round(targets[1] * ease)] as [number, number];
				if (t < 1) requestAnimationFrame(tick);
			}
			requestAnimationFrame(tick);
		};

		if (!el) {
			run();
			return;
		}
		const io = new IntersectionObserver(
			([e]) => {
				if (e?.isIntersecting) {
					run();
					io.disconnect();
				}
			},
			{ threshold: 0.2 }
		);
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<section
	id="stats"
	class="border-b border-background/10 bg-foreground py-6 text-background md:py-10 lg:py-12"
	aria-label="Company highlights"
>
	<div
		class="mx-auto flex max-w-7xl flex-col items-stretch px-4 sm:px-6 md:flex-row lg:px-8"
	>
		{#each stats as item, i (i)}
			{#if i > 0}
				<Separator decorative class="bg-background/10 md:hidden" />
				<Separator
					orientation="vertical"
					decorative
					class="hidden w-px self-stretch bg-background/10 md:block"
				/>
			{/if}
			<div
				class="flex flex-1 flex-col items-center py-3 text-center first:pt-0 last:pb-0 md:py-0 md:first:pl-0 md:last:pr-0 {i >
				0
					? 'md:pl-6'
					: ''} {i < stats.length - 1 ? 'md:pr-6' : ''}"
			>
				{#if item.kind === 'count'}
					<p
						class="text-2xl font-semibold tracking-tight text-primary tabular-nums sm:text-3xl md:text-4xl"
					>
						{counts[item.countIdx]}{item.suffix}
					</p>
				{:else}
					<p class="text-2xl font-semibold tracking-tight text-primary sm:text-3xl md:text-4xl">
						{item.headline}
					</p>
				{/if}
				<p
					class="mt-1 text-xs font-medium tracking-wider text-background/60 uppercase sm:mt-2 sm:text-sm dark:text-muted-foreground"
				>
					{item.line1}
				</p>
				<p class="text-xs text-background/70 sm:text-sm dark:text-foreground/70">
					{item.line2}
				</p>
			</div>
		{/each}
	</div>
</section>
