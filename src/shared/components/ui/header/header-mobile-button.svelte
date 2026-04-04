<script lang="ts">
	import { headerClass } from './header.svelte.ts';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
</script>

<button
	type="button"
	class="p-2 text-foreground/80 transition-colors duration-200 hover:text-foreground lg:hidden"
	onclick={() => (headerClass.menuOpen = !headerClass.menuOpen)}
	aria-label="Toggle menu"
	aria-expanded={headerClass.menuOpen}
	aria-controls="mobile-menu"
>
	{#if headerClass.menuOpen}
		<X class="h-5 w-5" />
	{:else}
		<Menu class="h-5 w-5" />
	{/if}
</button>
