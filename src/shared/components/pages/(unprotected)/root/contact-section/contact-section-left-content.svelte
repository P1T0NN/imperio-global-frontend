<script lang="ts">
	// CONFIG
	import { COMPANY_DATA } from '@/shared/constants';

	/** US display number → tel:+1… for mobile tap-to-call */
	const companyPhoneTel = `tel:+1${COMPANY_DATA.PHONE_NUMBER.replace(/\D/g, '')}`;
</script>

<div class="max-w-xl">
	<h2
		id="contact-heading"
		class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
	>
		Let's Have a Conversation
	</h2>

	<p class="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
		We don't need a polished CV or a cover letter. Just tell us a little about yourself and
		we'll be in touch within 24 hours. The first step is just a conversation — low pressure, no
		commitment. If it's a fit for both sides, we'll take it from there.
	</p>
	
	<p class="mt-6 text-base text-muted-foreground sm:text-lg">
		Prefer to call?
		<a
			href={companyPhoneTel}
			class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
		>
			{COMPANY_DATA.PHONE_NUMBER}
		</a>
	</p>
</div>
