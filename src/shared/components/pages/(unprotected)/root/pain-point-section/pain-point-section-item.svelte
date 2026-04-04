<script lang="ts">
    // SVELTEKIT IMPORTS
    import { backOut } from 'svelte/easing';
    import { scale } from 'svelte/transition';

    // DATA
    import { painPointsData } from '@/shared/data/painPointsData';

    let { reduceMotion }: { reduceMotion: boolean } = $props();

    function painPointIntro(i: number) {
		if (reduceMotion) {
			return { duration: 0, delay: 0, start: 1, opacity: 1 };
		}
		return {
			start: 0.88,
			opacity: 0,
			duration: 520,
			delay: 65 + i * 88,
			easing: backOut,
		};
	}
</script>

{#each painPointsData as painPoint, i (i)}
    <div
        class="absolute origin-center"
        style:z-index={i}
        style:top={painPoint.top}
        style:left={painPoint.left ?? 'auto'}
        style:right={'right' in painPoint ? painPoint.right : 'auto'}
        style:max-width={painPoint.maxW}
        in:scale|global={painPointIntro(i)}
        role="listitem"
    >
        <div
            class="rounded-lg border border-background/15 bg-background/8 px-4 py-3 text-left text-sm leading-snug text-background shadow-sm backdrop-blur-sm sm:px-5 sm:py-3.5 sm:text-base"
            style:transform="rotate({painPoint.rotate}deg)"
        >
            {painPoint.text}
        </div>
    </div>
{/each}