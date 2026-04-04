<script lang="ts">
    // SVELTEKIT IMPORTS
    import { resolve } from '$app/paths';

    // LIBRARIES
    import * as v from 'valibot';

	// CONFIG
	import { COMPANY_DATA, PAGE_ENDPOINTS } from '@/shared/constants';

	// CLASSES
	import { contactPageClass } from '@/routes/index.svelte.js';

	// COMPONENTS
	import { Field, FieldContent, FieldError, FieldLabel } from '@/shared/components/ui/field';
	import Input from '@/shared/components/ui/input/input.svelte';
	import Textarea from '@/shared/components/ui/textarea/textarea.svelte';
	import * as Select from '@/shared/components/ui/select';
    import { toast } from 'svelte-sonner';

	// ACTIONS
	import { sendContactFormEmail } from '@/features/contact/actions/contact-actions.remote';

    // UTILS
	import { handleValidationErrors } from '@/shared/utils/validationUtils';

	// SCHEMAS
	import { contactFormSchema } from '@/features/contact/schemas/contact-schemas';

	// LUCIDE ICONS
	import ArrowRight from '@lucide/svelte/icons/arrow-right';

	const hearAboutOptions = [
		{ value: 'instagram', label: 'Instagram' },
		{ value: 'linkedin', label: 'LinkedIn' },
		{ value: 'google', label: 'Google' },
		{ value: 'friend', label: 'Friend' },
		{ value: 'other', label: 'Other' }
	] as const;

	const hearAboutItems = hearAboutOptions.map(({ value, label }) => ({ value, label }));

	const hearAboutTriggerLabel = $derived(
		hearAboutOptions.find((o) => o.value === contactPageClass.contactInputs.hearAbout)?.label ??
			'Select one'
	);

	const handleContact = async () => {
		contactPageClass.errorStates.contactErrors = {};

		const dataToValidate = {
			firstName: contactPageClass.contactInputs.firstName,
			lastName: contactPageClass.contactInputs.lastName,
			email: contactPageClass.contactInputs.email,
			phone: contactPageClass.contactInputs.phone,
			city: contactPageClass.contactInputs.city,
			hearAbout: contactPageClass.contactInputs.hearAbout,
			message: contactPageClass.contactInputs.message
		};

		const validation = v.safeParse(contactFormSchema, dataToValidate);

		if (!validation.success) {
			contactPageClass.errorStates.contactErrors = handleValidationErrors(validation.issues);
			return;
		} else {
			contactPageClass.pendingStates.contactIsPending = true;

			const result = await sendContactFormEmail({
				firstName: validation.output.firstName,
				lastName: validation.output.lastName,
				email: validation.output.email,
				phone: validation.output.phone,
				city: validation.output.city,
				hearAbout: validation.output.hearAbout,
				message: validation.output.message
			});

			if (result.success) {
				toast.success(result.message);
				contactPageClass.resetContactFields();
			} else {
				toast.error(result.message);
			}
		}

		contactPageClass.pendingStates.contactIsPending = false;
	};
</script>

<div class="border border-border bg-background p-6 sm:p-8 md:p-10">
	<div class="flex flex-col gap-7">
		<div class="grid gap-7 sm:grid-cols-2">
			<Field data-invalid={!!contactPageClass.errorStates.contactErrors.firstName}>
				<FieldLabel for="firstName" class="font-medium text-foreground">First name *</FieldLabel>
				<FieldContent>
					<Input
						id="firstName"
						autocomplete="given-name"
						placeholder="Alex"
						bind:value={contactPageClass.contactInputs.firstName}
						oninput={() => contactPageClass.clearFieldError('firstName')}
						aria-invalid={contactPageClass.errorStates.contactErrors.firstName
							? 'true'
							: undefined}
					/>
					{#if contactPageClass.errorStates.contactErrors.firstName}
						<FieldError>{contactPageClass.errorStates.contactErrors.firstName[0]}</FieldError>
					{/if}
				</FieldContent>
			</Field>
			<Field data-invalid={!!contactPageClass.errorStates.contactErrors.lastName}>
				<FieldLabel for="lastName" class="font-medium text-foreground">Last name *</FieldLabel>
				<FieldContent>
					<Input
						id="lastName"
						autocomplete="family-name"
						placeholder="Smith"
						bind:value={contactPageClass.contactInputs.lastName}
						oninput={() => contactPageClass.clearFieldError('lastName')}
						aria-invalid={contactPageClass.errorStates.contactErrors.lastName
							? 'true'
							: undefined}
					/>
					{#if contactPageClass.errorStates.contactErrors.lastName}
						<FieldError>{contactPageClass.errorStates.contactErrors.lastName[0]}</FieldError>
					{/if}
				</FieldContent>
			</Field>
		</div>

		<Field data-invalid={!!contactPageClass.errorStates.contactErrors.email}>
			<FieldLabel for="email" class="font-medium text-foreground">Email *</FieldLabel>
			<FieldContent>
				<Input
					id="email"
					type="email"
					autocomplete="email"
					placeholder="you@example.com"
					bind:value={contactPageClass.contactInputs.email}
					oninput={() => contactPageClass.clearFieldError('email')}
					aria-invalid={contactPageClass.errorStates.contactErrors.email ? 'true' : undefined}
				/>
				{#if contactPageClass.errorStates.contactErrors.email}
					<FieldError>{contactPageClass.errorStates.contactErrors.email[0]}</FieldError>
				{/if}
			</FieldContent>
		</Field>

		<Field data-invalid={!!contactPageClass.errorStates.contactErrors.phone}>
			<FieldLabel for="phone" class="font-medium text-foreground">
				Phone <span class="font-normal text-muted-foreground">(optional)</span>
			</FieldLabel>
			<FieldContent>
				<Input
					id="phone"
					type="tel"
					autocomplete="tel"
					placeholder="+1 …"
					bind:value={contactPageClass.contactInputs.phone}
					oninput={() => contactPageClass.clearFieldError('phone')}
					aria-invalid={contactPageClass.errorStates.contactErrors.phone ? 'true' : undefined}
				/>
				{#if contactPageClass.errorStates.contactErrors.phone}
					<FieldError>{contactPageClass.errorStates.contactErrors.phone[0]}</FieldError>
				{/if}
			</FieldContent>
		</Field>

		<Field data-invalid={!!contactPageClass.errorStates.contactErrors.city}>
			<FieldLabel for="city" class="font-medium text-foreground">City / location *</FieldLabel>
			<FieldContent>
				<Input
					id="city"
					autocomplete="address-level2"
					placeholder="Your city or area"
					bind:value={contactPageClass.contactInputs.city}
					oninput={() => contactPageClass.clearFieldError('city')}
					aria-invalid={contactPageClass.errorStates.contactErrors.city ? 'true' : undefined}
				/>
				{#if contactPageClass.errorStates.contactErrors.city}
					<FieldError>{contactPageClass.errorStates.contactErrors.city[0]}</FieldError>
				{/if}
			</FieldContent>
		</Field>

		<Field data-invalid={!!contactPageClass.errorStates.contactErrors.hearAbout}>
			<FieldLabel for="hearAbout" class="font-medium text-foreground">
				How did you hear about us?
			</FieldLabel>
			<FieldContent>
				<Select.Root
					type="single"
					items={hearAboutItems}
					bind:value={contactPageClass.contactInputs.hearAbout}
					onValueChange={() => contactPageClass.clearFieldError('hearAbout')}
				>
					<Select.Trigger
						id="hearAbout"
						class="w-full min-w-0 justify-between"
						aria-invalid={contactPageClass.errorStates.contactErrors.hearAbout ? 'true' : undefined}
					>
						{hearAboutTriggerLabel}
					</Select.Trigger>
					<Select.Content>
						{#each hearAboutOptions as opt (opt.value)}
							<Select.Item value={opt.value} label={opt.label}>{opt.label}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
				{#if contactPageClass.errorStates.contactErrors.hearAbout}
					<FieldError>{contactPageClass.errorStates.contactErrors.hearAbout[0]}</FieldError>
				{/if}
			</FieldContent>
		</Field>

		<Field data-invalid={!!contactPageClass.errorStates.contactErrors.message}>
			<FieldLabel for="message" class="font-medium text-foreground">
				Tell us one thing that made you reach out today
				<span class="font-normal text-muted-foreground">(optional)</span>
			</FieldLabel>
			<FieldContent>
				<Textarea
					id="message"
					maxlength={100}
					rows={3}
					placeholder="A sentence or two is enough."
					bind:value={contactPageClass.contactInputs.message}
					oninput={() => contactPageClass.clearFieldError('message')}
					aria-invalid={contactPageClass.errorStates.contactErrors.message ? 'true' : undefined}
					class="min-h-20"
				/>
				<p class="text-xs text-muted-foreground">Max 100 characters.</p>
				{#if contactPageClass.errorStates.contactErrors.message}
					<FieldError>{contactPageClass.errorStates.contactErrors.message[0]}</FieldError>
				{/if}
			</FieldContent>
		</Field>

		<p class="text-xs leading-relaxed text-muted-foreground">
			By submitting this application with your phone number, you consent to receive text messages
			regarding potential employment from {COMPANY_DATA.NAME} at the number provided. Phone number
			is not required to submit, and consent is not a condition of employment. Msg &amp; data rates
			may apply. Msg frequency varies. Unsubscribe at any time by replying STOP. Reply HELP for
			help. See our
			<a
				href={resolve(PAGE_ENDPOINTS.PRIVACY_POLICY)}
				class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
			>
				Privacy Policy
			</a>.
		</p>

		<button
			type="button"
			onclick={handleContact}
			disabled={contactPageClass.pendingStates.contactIsPending}
			class="group flex w-full items-center justify-center gap-2 rounded-md bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
		>
			{#if contactPageClass.pendingStates.contactIsPending}
				<span
					class="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
					aria-hidden="true"
				></span>
				Sending...
			{:else}
				Send My Details
				<ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" />
			{/if}
		</button>

		<p class="text-center text-xs leading-relaxed text-muted-foreground">
			We typically respond within 24 hours. Your details are never shared with third parties.
		</p>
	</div>
</div>
