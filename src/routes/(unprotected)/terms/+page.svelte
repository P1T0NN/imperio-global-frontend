<script lang="ts">
	// SVELTEKIT IMPORTS
	import { resolve } from '$app/paths';

	// CONFIG
	import { COMPANY_DATA, PAGE_ENDPOINTS } from '@/shared/constants';
</script>

<svelte:head>
	<title>Terms and Conditions — {COMPANY_DATA.NAME}</title>
</svelte:head>

<main class="mx-auto max-w-3xl px-4 py-20">
	<h1 class="text-2xl font-semibold">Terms and Conditions</h1>
	<p class="mt-2 text-sm text-muted-foreground">Last updated: January 28, 2025</p>
	<p class="mt-6 text-base leading-relaxed text-muted-foreground">
		Please read these terms and conditions carefully before using Our Service.
	</p>

	<div class="mt-10 space-y-10 text-base leading-relaxed text-muted-foreground">
		<section class="space-y-4" aria-labelledby="terms-interpretation-heading">
			<h2 id="terms-interpretation-heading" class="text-xl font-semibold text-foreground">
				Interpretation and Definitions
			</h2>
			<h3 class="text-lg font-semibold text-foreground">Interpretation</h3>
			<p>
				The words of which the initial letter is capitalized have meanings defined under the following
				conditions. The following definitions shall have the same meaning regardless of whether they
				appear in singular or in plural.
			</p>
			<h3 class="text-lg font-semibold text-foreground">Definitions</h3>
			<p>For the purposes of these Terms and Conditions:</p>
			<ul class="list-disc space-y-3 pl-5">
				<li>
					<strong class="text-foreground">Affiliate</strong> means an entity that controls, is controlled
					by or is under common control with a party, where &quot;control&quot; means ownership of 50% or
					more of the shares, equity interest or other securities entitled to vote for election of
					directors or other managing authority.
				</li>
				<li>
					<strong class="text-foreground">Country</strong> refers to: {COMPANY_DATA.REGISTERED_STATE}, United
					States
				</li>
				<li>
					<strong class="text-foreground">Company</strong> (referred to as either &quot;the Company&quot;,
					&quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Agreement) refers to {COMPANY_DATA.NAME},
					{COMPANY_DATA.REGISTERED_OFFICE}.
				</li>
				<li>
					<strong class="text-foreground">Device</strong> means any device that can access the Service such
					as a computer, a cellphone or a digital tablet.
				</li>
				<li><strong class="text-foreground">Service</strong> refers to the Website.</li>
				<li>
					<strong class="text-foreground">Terms and Conditions</strong> (also referred as
					&quot;Terms&quot;) mean these Terms and Conditions that form the entire agreement between You and
					the Company regarding the use of the Service.
				</li>
				<li>
					<strong class="text-foreground">Third-party Social Media Service</strong> means any services or
					content (including data, information, products or services) provided by a third-party that may be
					displayed, included or made available by the Service.
				</li>
				<li>
					<strong class="text-foreground">Website</strong> refers to {COMPANY_DATA.NAME}, accessible from
					<a
						href={COMPANY_DATA.COMPANY_URL}
						class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
						rel="external noopener noreferrer"
						target="_blank"
					>
						{COMPANY_DATA.DOMAIN}
					</a>
				</li>
				<li>
					<strong class="text-foreground">You</strong> means the individual accessing or using the Service,
					or the company, or other legal entity on behalf of which such individual is accessing or using the
					Service, as applicable.
				</li>
			</ul>
		</section>

		<section class="space-y-4" aria-labelledby="terms-acknowledgment-heading">
			<h2 id="terms-acknowledgment-heading" class="text-xl font-semibold text-foreground">Acknowledgment</h2>
			<p>
				These are the Terms and Conditions governing the use of this Service and the agreement that operates
				between You and the Company. These Terms and Conditions set out the rights and obligations of all users
				regarding the use of the Service.
			</p>
			<p>
				Your access to and use of the Service is conditioned on Your acceptance of and compliance with these
				Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or
				use the Service.
			</p>
			<p>
				By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree
				with any part of these Terms and Conditions, then You may not access the Service.
			</p>
			<p>
				You represent that you are over the age of 18. The Company does not permit those under 18 to use the
				Service.
			</p>
			<p>
				Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the
				Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the
				collection, use and disclosure of Your personal information when You use the Application or the Website
				and tells You about Your privacy rights and how the law protects You. Please read Our
				<a
					href={resolve(PAGE_ENDPOINTS.PRIVACY_POLICY)}
					class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
				>
					Privacy Policy
				</a>
				carefully before using Our Service.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-messaging-heading">
			<h2 id="terms-messaging-heading" class="text-xl font-semibold text-foreground">
				Messaging Terms and Conditions
			</h2>
			<p>
				You agree to receive informational messages (appointment reminders, account notifications, etc.) from
				{COMPANY_DATA.NAME}. Message frequency varies. Message and data rates may apply. For help, reply HELP
				or email us at
				<a
					href="mailto:{COMPANY_DATA.EMAIL}"
					class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
					rel="external noopener noreferrer"
					>{COMPANY_DATA.EMAIL}</a
				>. You can opt out at any time by replying STOP.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-links-heading">
			<h2 id="terms-links-heading" class="text-xl font-semibold text-foreground">Links to Other Websites</h2>
			<p>
				Our Service may contain links to third-party web sites or services that are not owned or controlled by
				the Company.
			</p>
			<p>
				The Company has no control over, and assumes no responsibility for, the content, privacy policies, or
				practices of any third-party web sites or services. You further acknowledge and agree that the Company
				shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to
				be caused by or in connection with the use of or reliance on any such content, goods or services
				available on or through any such web sites or services.
			</p>
			<p>
				We strongly advise You to read the terms and conditions and privacy policies of any third-party web
				sites or services that You visit.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-termination-heading">
			<h2 id="terms-termination-heading" class="text-xl font-semibold text-foreground">Termination</h2>
			<p>
				We may terminate or suspend Your access immediately, without prior notice or liability, for any reason
				whatsoever, including without limitation if You breach these Terms and Conditions.
			</p>
			<p>Upon termination, your right to use the Service will cease immediately.</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-liability-heading">
			<h2 id="terms-liability-heading" class="text-xl font-semibold text-foreground">Limitation of Liability</h2>
			<p>
				Notwithstanding any damages that You might incur, the entire liability of the Company and any of its
				suppliers under any provision of this Terms and Your exclusive remedy for all the foregoing shall be
				limited to the amount actually paid by You through the Service or 1 USD if You haven't purchased
				anything through the Service.
			</p>
			<p>
				To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be
				liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not
				limited to, damages for loss of profits, loss of data or other information, for business
				interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or
				inability to use the Service, third-party software and/or third-party hardware used with the Service, or
				otherwise in connection with any provision of this Terms), even if the Company or any supplier has
				been advised of the possibility of such damages and even if the remedy fails of its essential purpose.
			</p>
			<p>
				Some states do not allow the exclusion of implied warranties or limitation of liability for incidental
				or consequential damages, which means that some of the above limitations may not apply. In these
				states, each party's liability will be limited to the greatest extent permitted by law.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-disclaimer-heading">
			<h2 id="terms-disclaimer-heading" class="text-xl font-semibold text-foreground">
				&quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer
			</h2>
			<p>
				The Service is provided to You &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; and with all faults and
				defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company,
				on its own behalf and on behalf of its Affiliates and its and their respective licensors and service
				providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with
				respect to the Service, including all implied warranties of merchantability, fitness for a particular
				purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of
				performance, usage or trade practice. Without limitation to the foregoing, the Company provides no
				warranty or undertaking, and makes no representation of any kind that the Service will meet Your
				requirements, achieve any intended results, be compatible or work with any other software, applications,
				systems or services, operate without interruption, meet any performance or reliability standards or be
				error free or that any errors or defects can or will be corrected.
			</p>
			<p>
				Without limiting the foregoing, neither the Company nor any of the company's provider makes any
				representation or warranty of any kind, express or implied: (i) as to the operation or availability of
				the Service, or the information, content, and materials or products included thereon; (ii) that the
				Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any
				information or content provided through the Service; or (iv) that the Service, its servers, the content,
				or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms,
				malware, time bombs or other harmful components.
			</p>
			<p>
				Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on
				applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may
				not apply to You. But in such a case the exclusions and limitations set forth in this section shall be
				applied to the greatest extent enforceable under applicable law.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-governing-heading">
			<h2 id="terms-governing-heading" class="text-xl font-semibold text-foreground">Governing Law</h2>
			<p>
				The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of
				the Service. Your use of the Application may also be subject to other local, state, national, or
				international laws.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-disputes-heading">
			<h2 id="terms-disputes-heading" class="text-xl font-semibold text-foreground">Disputes Resolution</h2>
			<p>
				If You have any concern or dispute about the Service, you agree to first try to resolve the dispute
				informally by contacting the Company.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-eu-heading">
			<h2 id="terms-eu-heading" class="text-xl font-semibold text-foreground">For European Union (EU) Users</h2>
			<p>
				If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the
				country in which You are resident.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-us-heading">
			<h2 id="terms-us-heading" class="text-xl font-semibold text-foreground">United States Legal Compliance</h2>
			<p>
				You represent and warrant that (i) You are not located in a country that is subject to the United States
				government embargo, or that has been designated by the United States government as a &quot;terrorist
				supporting&quot; country, and (ii) You are not listed on any United States government list of
				prohibited or restricted parties.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-severability-heading">
			<h2 id="terms-severability-heading" class="text-xl font-semibold text-foreground">
				Severability and Waiver
			</h2>
			<h3 class="text-lg font-semibold text-foreground">Severability</h3>
			<p>
				If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed
				and interpreted to accomplish the objectives of such provision to the greatest extent possible under
				applicable law and the remaining provisions will continue in full force and effect.
			</p>
			<h3 class="text-lg font-semibold text-foreground">Waiver</h3>
			<p>
				Except as provided herein, the failure to exercise a right or to require performance of an obligation
				under these Terms shall not affect a party's ability to exercise such right or require such performance
				at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-translation-heading">
			<h2 id="terms-translation-heading" class="text-xl font-semibold text-foreground">
				Translation Interpretation
			</h2>
			<p>
				These Terms and Conditions may have been translated if We have made them available to You on our
				Service. You agree that the original English text shall prevail in the case of a dispute.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-changes-heading">
			<h2 id="terms-changes-heading" class="text-xl font-semibold text-foreground">
				Changes to These Terms and Conditions
			</h2>
			<p>
				We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a
				revision is material, we will make reasonable efforts to provide at least 30 days' notice prior to any
				new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
			</p>
			<p>
				By continuing to access or use Our Service after those revisions become effective, you agree to be
				bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using
				the website and the Service.
			</p>
		</section>

		<section class="space-y-4" aria-labelledby="terms-contact-heading">
			<h2 id="terms-contact-heading" class="text-xl font-semibold text-foreground">Contact Us</h2>
			<p>If you have any questions about these Terms and Conditions, you can contact us:</p>
			<ul class="list-disc space-y-2 pl-5">
				<li>
					By email:
					<a
						href="mailto:{COMPANY_DATA.EMAIL}"
						class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
						rel="external noopener noreferrer"
						>{COMPANY_DATA.EMAIL}</a
					>
				</li>
				<li>
					By visiting this page on our website:
					<a
						href={COMPANY_DATA.COMPANY_URL}
						class="font-medium text-primary underline underline-offset-2 hover:text-primary/90"
						rel="external noopener noreferrer"
						target="_blank"
					>
						{COMPANY_DATA.DOMAIN}
					</a>
				</li>
			</ul>
		</section>
	</div>
</main>
