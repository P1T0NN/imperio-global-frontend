<script lang="ts">
	// COMPONENTS
	import { Accordion } from '@/shared/components/ui/accordion';
	import { Separator } from '@/shared/components/ui/separator';

	// COMPONENTS
	import FaqSectionItem from './faq-section-item.svelte';
</script>

<section
	id="faq"
	class="border-b border-border bg-background py-20 sm:py-28"
	aria-labelledby="faq-heading"
>
	<div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
		<h2
			id="faq-heading"
			class="text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
		>
			Questions We Get All the Time
		</h2>

		<div class="mt-12 flex w-full flex-col">
			<Separator decorative />

			<Accordion type="multiple" class="w-full rounded-none border-0 shadow-none">
				<FaqSectionItem />
			</Accordion>
			
			<Separator decorative />
		</div>
	</div>
</section>

