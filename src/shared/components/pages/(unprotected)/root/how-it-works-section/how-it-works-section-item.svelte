<script lang="ts">
    // COMPONENTS
	import { Separator } from '@/shared/components/ui/separator';

	// DATA
	import { howItWorksData } from '@/shared/data/howItWorksData';

	let { visible }: { visible: boolean } = $props();

	const staggerDelays = ['delay-0', 'delay-[180ms]', 'delay-[360ms]'] as const;
</script>

{#each howItWorksData as step, i (step.title)}
	{@const above = i % 2 === 0}
	<li
		class="step relative opacity-0 translate-y-[22px] transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none max-[719px]:ml-[0.35rem] max-[719px]:flex max-[719px]:gap-5 max-[719px]:border-l max-[719px]:border-primary/20 max-[719px]:py-6 max-[719px]:pl-6 min-[720px]:flex min-[720px]:flex-col min-[720px]:items-center {above
			? 'min-[720px]:justify-start min-[720px]:pb-0'
			: 'min-[720px]:justify-end min-[720px]:pt-0'} {staggerDelays[i] ?? 'delay-0'} [&.step-visible]:translate-y-0 [&.step-visible]:opacity-100"
		class:step-visible={visible}
		style="--delay: {i * 180}ms"
	>
		<div
			class="step__dot flex size-[0.7rem] shrink-0 items-center justify-center rounded-full border border-primary/50 bg-foreground max-[719px]:absolute max-[719px]:top-7.5 max-[719px]:left-[calc(-0.35rem-1px)] min-[720px]:my-4"
			aria-hidden="true"
		>
			<div
				class="size-[0.28rem] scale-0 rounded-full bg-primary opacity-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] [transition-delay:calc(var(--delay)+500ms)] motion-reduce:scale-100 motion-reduce:opacity-100 in-[.step-visible]:scale-100 in-[.step-visible]:opacity-100"
			></div>
		</div>

		<div
			class="flex w-full flex-col gap-2 rounded-xl border border-background/10 bg-background/5 p-[1.375rem_1.5rem] {above
				? 'min-[720px]:mb-auto'
				: 'min-[720px]:mt-auto'}"
		>
			<p
				class="m-0 text-[0.6rem] font-semibold tracking-[0.18em] text-background/30 uppercase dark:text-foreground/50"
			>
				{step.tag}
			</p>
			<h3
				class="m-0 text-[clamp(1rem,1.8vw,1.25rem)] leading-tight font-semibold tracking-tight text-background dark:text-foreground"
			>
				{step.title}
			</h3>
			<p
				class="m-0 text-pretty text-[0.9rem] leading-relaxed text-background/50 dark:text-foreground/70"
			>
				{step.body}
			</p>
			<div class="mt-1 flex flex-col gap-0">
				<Separator decorative class="bg-background/10" />
				<div class="flex items-baseline gap-1.5 pt-3">
					<span class="text-lg leading-none font-bold tracking-tight text-primary">
						{step.metric}
					</span>
					<span
						class="text-[0.6875rem] font-medium tracking-[0.08em] text-background/30 uppercase dark:text-foreground/50"
					>
						{step.metricLabel}
					</span>
				</div>
			</div>
		</div>
	</li>
{/each}
