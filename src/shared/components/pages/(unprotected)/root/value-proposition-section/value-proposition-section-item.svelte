<script lang="ts">
    // DATA
    import { valuePropositionData } from '@/shared/data/valuePropositionData';

    let { inView }: { inView: boolean } = $props();

    const staggerDelays = ['delay-0', 'delay-[160ms]', 'delay-[320ms]'] as const;
</script>

{#each valuePropositionData as valueProposition, i (valueProposition.step)}
    {@const flip = i % 2 === 1}
    <div
        class="pillar-row relative flex flex-col gap-6 py-[clamp(2.5rem,5vw,3.5rem)] opacity-0 translate-y-7 transition-[opacity,transform] duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none min-[800px]:grid min-[800px]:items-start min-[800px]:gap-x-12 min-[800px]:gap-y-0 {flip
            ? "min-[800px]:grid-cols-[180px_minmax(0,1fr)_160px] min-[800px]:[grid-template-areas:'stat_content_meta']"
            : "min-[800px]:grid-cols-[160px_minmax(0,1fr)_180px] min-[800px]:[grid-template-areas:'meta_content_stat']"} {staggerDelays[i] ?? 'delay-0'} [&.in-view]:translate-y-0 [&.in-view]:opacity-100"
        class:in-view={inView}
    >
        <div
            class="absolute top-0 right-0 left-0 h-px bg-linear-to-r from-primary via-primary/35 to-transparent"
            aria-hidden="true"
        ></div>

        <span
            class="pointer-events-none absolute -bottom-0.5 -left-0.5 z-0 select-none text-[clamp(5rem,14vw,10rem)] leading-none font-bold tracking-tighter text-primary/10"
            aria-hidden="true">{valueProposition.step}</span>

        <div
            class="relative z-10 flex flex-col gap-3.5 min-[800px]:[grid-area:meta]"
        >
            {#if valueProposition.Icon}
                {@const Icon = valueProposition.Icon}
                <div
                    class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/40 text-primary"
                >
                    <Icon class="size-5" strokeWidth={1.5} />
                    <span class="sr-only">Step {valueProposition.step}</span>
                </div>
            {:else}
                <span class="sr-only">Step {valueProposition.step}</span>
            {/if}
            {#if valueProposition.kicker}
                <p
                    class="m-0 text-[0.625rem] leading-snug font-semibold tracking-[0.18em] text-background/30 uppercase"
                >
                    {valueProposition.kicker}
                </p>
            {/if}
        </div>

        <div
            class="relative z-10 flex min-w-0 flex-col gap-4 min-[800px]:[grid-area:content]"
        >
            <h3
                class="m-0 text-balance text-[clamp(1.125rem,2.2vw,1.5rem)] leading-tight font-semibold tracking-tight text-background"
            >
                {valueProposition.title}
            </h3>
            <p
                class="m-0 max-w-[52ch] text-pretty text-[0.9375rem] leading-relaxed text-background/50"
            >
                {valueProposition.body}
            </p>
        </div>

        <div
            class="relative z-10 flex flex-col gap-1.5 min-[800px]:[grid-area:stat] {flip
                ? 'min-[800px]:items-start min-[800px]:text-left'
                : 'min-[800px]:items-end min-[800px]:text-right'}"
        >
            <p
                class="m-0 text-[clamp(1.75rem,3.5vw,2.5rem)] leading-none font-semibold tracking-tight text-primary"
            >
                {valueProposition.stat}
            </p>
            <p
                class="m-0 max-w-[18ch] text-[0.6875rem] leading-snug font-medium tracking-[0.08em] text-background/30 uppercase {flip
                    ? 'min-[800px]:max-w-[18ch]'
                    : 'min-[800px]:max-w-[22ch]'}"
            >
                {valueProposition.statLabel}
            </p>
        </div>
    </div>
{/each}