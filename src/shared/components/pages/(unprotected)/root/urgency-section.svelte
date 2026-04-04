<script lang="ts">
	// COMPONENTS
	import { Button } from '@/shared/components/ui/button';
</script>

<section
	id="hiring"
	class="border-b border-border bg-primary py-14 text-primary-foreground sm:py-16"
	aria-labelledby="hiring-heading"
>
	<div class="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
		<p
			class="inline-flex items-center gap-2 border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs font-semibold tracking-widest uppercase"
		>
			Now hiring
		</p>

		<h2
			id="hiring-heading"
			class="max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
		>
			We're Currently Onboarding for Immediate Starts
		</h2>

		<p class="max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
			Spots fill fast. We review applications on a rolling basis — don't sit on this.
		</p>
		
		<Button
			href="#contact"
			class="h-12 rounded-sm bg-foreground px-10 text-sm font-semibold text-background hover:bg-foreground/90"
		>
			Check Your Availability
		</Button>
	</div>
</section>
