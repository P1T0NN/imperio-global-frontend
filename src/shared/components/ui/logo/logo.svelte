<script lang="ts">
	// SVELTEKIT IMPORTS
	import { resolve } from '$app/paths';

	// CONFIG
	import { COMPANY_DATA, PAGE_ENDPOINTS } from '@/shared/constants';

	let {
		class: imgClass = 'max-h-[68px] w-auto object-contain object-left h-8 sm:h-9',
		forFooter = false,
	}: {
		class?: string;
		/** Dark footer bar: use the light-on-dark wordmark asset. */
		forFooter?: boolean;
	} = $props();

	const logoSrc = $derived(
		forFooter
			? '/logo/opt/logo-full-white-1280w.webp'
			: '/logo/opt/logo-full-1280w.webp',
	);
</script>

<a
	href={resolve(PAGE_ENDPOINTS.ROOT)}
	class="inline-block shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
	aria-label={`${COMPANY_DATA.NAME} — Home`}
>
	<img
		src={logoSrc}
		alt=""
		class="block shrink-0 {imgClass}"
		width={180}
		height={48}
		decoding="async"
	/>
</a>
