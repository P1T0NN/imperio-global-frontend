<script lang="ts">
	// CONFIG
	import { PAGE_ENDPOINTS } from '@/shared/constants';

	// CLASSES
	import { headerClass, mobileLinks } from './header.svelte.ts';

	// COMPONENTS
	import { Separator } from '@/shared/components/ui/separator';
</script>

<nav class="pt-4" aria-label="Mobile navigation">
	<Separator decorative class="bg-border/50" />
	<ul class="flex flex-col gap-1 pt-4">
		{#each mobileLinks as link (link.href)}
			<li>
				<a
					href={link.href}
					onclick={() => (headerClass.menuOpen = false)}
					class="block rounded-lg px-3 py-3 text-base font-medium text-foreground/80 transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
				>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>

	<div class="mt-4">
		<Separator decorative class="bg-border/50" />
		<div class="pt-4">
			<a
				href={PAGE_ENDPOINTS.CONTACT}
				onclick={() => (headerClass.menuOpen = false)}
				class="inline-flex h-11 w-full items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
			>
				See If You Qualify
			</a>
		</div>
	</div>
</nav>
