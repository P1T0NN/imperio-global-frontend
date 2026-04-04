<script lang="ts">
	// CLASSES
	import { mobileLinks } from './header.svelte.ts';
</script>

<div class="hidden items-center gap-8 lg:flex">
	{#each mobileLinks as link (link.href)}
		<a
			href={link.href}
			class="text-sm tracking-wide text-foreground/70 transition-colors duration-200 hover:text-foreground"
		>
			{link.label}
		</a>
	{/each}
</div>
