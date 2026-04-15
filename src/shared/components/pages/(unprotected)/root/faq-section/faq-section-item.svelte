<script lang="ts">
    // COMPONENTS
	import {
		AccordionContent,
		AccordionItem,
		AccordionTrigger,
	} from '@/shared/components/ui/accordion';
	import { Separator } from '@/shared/components/ui/separator';

    // DATA
    import { faqData } from '@/shared/data/faqData';
</script>

{#each faqData as item, i (item.value)}
    {@const showSeparator = i > 0}
    <AccordionItem value={item.value} class="border-0 not-last:border-b-0 data-open:bg-transparent">
        {#if showSeparator}
            <Separator decorative />
        {/if}

        <AccordionTrigger
            level={3}
            class="gap-4 py-4 text-left text-base font-semibold text-foreground hover:no-underline **:data-[slot=accordion-trigger-icon]:text-primary **:data-[slot=accordion-trigger-icon]:size-4"
        >
            {item.question}
        </AccordionTrigger>

        <AccordionContent
            class="text-sm leading-relaxed text-muted-foreground sm:text-base [&_p]:m-0"
        >
            <p class="whitespace-pre-line">{item.answer}</p>
        </AccordionContent>
    </AccordionItem>
{/each}
