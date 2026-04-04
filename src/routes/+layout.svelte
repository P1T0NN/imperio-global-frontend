<script lang="ts">
	import './layout.css';

	// COMPONENTS
	import Header from '@/shared/components/ui/header/header.svelte';
	import Footer from '@/shared/components/ui/footer/footer.svelte';
	import { Toaster } from 'svelte-sonner';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href="/logo/logo.png" sizes="any" />
</svelte:head>

<Header />
{@render children()}
<Footer />
<Toaster richColors position="top-center" />