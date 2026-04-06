<script lang="ts">
	// SVELTEKIT IMPORTS
	import { resolve } from '$app/paths';
	
	// CONFIG
	import { PAGE_ENDPOINTS } from '@/shared/constants';

	// CLASSES
	import { headerClass } from './header.svelte.ts';

	// COMPONENTS
	import HeaderMobile from './header-mobile.svelte';
	import HeaderMobileButton from './header-mobile-button.svelte';
	import HeaderNavigation from './header-navigation.svelte';
	import Logo from '@/shared/components/ui/logo/logo.svelte';

	let { isFloating = true }: { isFloating?: boolean } = $props();
</script>

<header
	class={isFloating
		? 'fixed top-0 right-0 left-0 z-50 min-w-0 overflow-x-clip px-4 pt-4'
		: 'sticky top-0 z-50 w-full min-w-0 overflow-x-clip border-b border-border bg-background/95 backdrop-blur-sm'}
	aria-label="Site header"
>
	<nav
		class={isFloating
			? 'mx-auto max-w-7xl min-w-0 rounded-lg border border-border/60 bg-background/80 px-6 py-0 shadow-[0_10px_50px_oklch(0_0_0/0.08)] backdrop-blur-md lg:px-8'
			: 'mx-auto max-w-7xl min-w-0 border-0 bg-transparent px-6 py-0 shadow-none lg:px-8'}
		aria-label="Primary"
	>
		<div
			class="flex h-[68px] min-w-0 items-center justify-between gap-3 lg:justify-start lg:gap-8"
		>
			<div
				class="flex min-w-0 flex-1 items-center gap-0 pr-2 lg:flex-initial lg:shrink-0 lg:pr-0"
			>
				<Logo
					class="h-11 w-auto max-h-[68px] shrink-0 object-contain object-left"
				/>
			</div>

			<HeaderNavigation />

			<div class="flex shrink-0 items-center justify-end gap-3 sm:gap-4">
				<a
					href={resolve(PAGE_ENDPOINTS.CONTACT)}
					class="hidden h-9 items-center justify-center rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
				>
					See If You Qualify
				</a>
				<HeaderMobileButton />
			</div>
		</div>

		<div
			id="mobile-menu"
			class="grid transition-[grid-template-rows] duration-300 ease-out lg:hidden"
			style="grid-template-rows: {headerClass.menuOpen ? '1fr' : '0fr'}"
		>
			<div class="overflow-hidden">
				<div class="pb-5">
					<HeaderMobile />
				</div>
			</div>
		</div>
	</nav>
</header>

<!-- Spacer: floating bar = top padding + nav row -->
<div
	class={isFloating ? 'h-[calc(68px+1rem)]' : 'h-[68px]'}
	aria-hidden="true"
></div>
