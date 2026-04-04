<script lang="ts">
	// COMPONENTS
	import ContactSectionLeftContent from './contact-section-left-content.svelte';
	import ContactSectionRightContent from './contact-section-right-content.svelte';
</script>

<section
	id="contact"
	class="border-b border-border bg-background py-20 sm:py-28"
	aria-labelledby="contact-heading"
>
	<div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
		<ContactSectionLeftContent />
		<ContactSectionRightContent />
	</div>
</section>
