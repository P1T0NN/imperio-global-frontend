<script lang="ts">
	// SVELTEKIT IMPORTS
	import { resolve } from '$app/paths';

	// CONFIG
	import { COMPANY_DATA, PAGE_ENDPOINTS } from '@/shared/constants';

	// COMPONENTS
	import Logo from '@/shared/components/ui/logo/logo.svelte';
	import { Separator } from '@/shared/components/ui/separator';
</script>

<footer class="bg-foreground text-background" id="footer">
	<Separator decorative class="bg-background/10" />

	<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
		<div class="grid gap-10 md:grid-cols-3 md:gap-8">
			<div>
				<Logo
					forFooter
					class="h-16 w-auto max-w-full object-contain object-left sm:h-20 lg:h-24"
				/>
				<p class="mt-3 max-w-xs text-sm leading-relaxed text-background/70">
					Building careers. Developing people. Changing lives.
				</p>
			</div>

			<div>
				<p class="text-xs font-semibold tracking-widest text-background/40 uppercase">
					On this page
				</p>

				<nav class="mt-4 flex flex-col gap-2 text-sm" aria-label="Footer">
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.ROOT)}>Home</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.PAIN_POINTS)}>Pain points?</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.VALUE_PROPOSITION)}>What we offer</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.HOW_IT_WORKS)}>How it works</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.TESTIMONIALS)}>Testimonials</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.FAQ)}>FAQ</a>
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.CONTACT)}>Contact</a>
				</nav>
			</div>

			<div>
				<p class="text-xs font-semibold tracking-widest text-background/40 uppercase">
					Connect
				</p>

				<p class="mt-4 text-sm">
					<a class="text-background/85 hover:text-primary" href={resolve(PAGE_ENDPOINTS.CONTACT)}>{COMPANY_DATA.EMAIL}</a>
				</p>

				<div class="mt-4 flex gap-4">
					<a
						class="text-sm font-medium text-background/85 hover:text-primary"
						href={COMPANY_DATA.INSTAGRAM_URL}
						target="_blank"
						rel="external noopener noreferrer"
					>
						Instagram
					</a>
				</div>
				
				<p class="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-background/55">
					<a class="hover:text-primary" href={resolve(PAGE_ENDPOINTS.PRIVACY_POLICY)}>Privacy Policy</a>
					<a class="hover:text-primary" href={resolve(PAGE_ENDPOINTS.TERMS_OF_SERVICE)}>Terms</a>
				</p>
			</div>
		</div>

		<Separator decorative class="mt-12 bg-background/10" />

		<p class="pt-8 text-center text-xs text-background/50">
			© {new Date().getFullYear()} {COMPANY_DATA.NAME}. All Rights Reserved.
		</p>
	</div>
</footer>