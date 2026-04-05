<script lang="ts">
	// SVELTEKIT IMPORTS
	import { resolve } from '$app/paths';

	// CONFIG
	import { COMPANY_DATA, PAGE_ENDPOINTS } from '@/shared/constants';

	// UTILS
	import { cn } from '@/shared/utils/utils';

	let {
		class: className = '',
		imgClass = 'h-8 w-auto sm:h-9',
		variant = 'default',
	}: {
		class?: string;
		/** Tailwind classes for the `<img>` (e.g. larger in header on phones) */
		imgClass?: string;
		/** Use on dark footer / dark bars when the asset is a dark mark */
		variant?: 'default' | 'on-dark';
	} = $props();
</script>

<a
	href={resolve(PAGE_ENDPOINTS.ROOT)}
	class={cn(
		'inline-flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		variant === 'on-dark' && 'brightness-0 invert',
		className,
	)}
	aria-label={`${COMPANY_DATA.NAME} — Home`}
>
	<img
		src="/logo/logo.png"
		alt=""
		class={cn('max-h-[68px] w-auto object-contain object-left', imgClass)}
		width={180}
		height={48}
		decoding="async"
	/>
</a>
