// SVELTEKIT IMPORTS
import { env } from '$env/dynamic/private';
import { command } from '$app/server';

// LIBRARIES
import { Resend } from 'resend';

// CONFIG
import { COMPANY_DATA } from '@/shared/constants';

// SCHEMAS
import { contactFormSchema } from '../schemas/contact-schemas';

function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

export const sendContactFormEmail = command(contactFormSchema, async (data) => {
	const key = env.RESEND_API_KEY;
	if (!key) {
		return {
			success: false,
			message: 'Email service is not configured.',
			data: null
		};
	}

	const resend = new Resend(key);
	const subject = `Website application — ${data.firstName} ${data.lastName}`;
	const hear = data.hearAbout.trim() === '' ? '—' : escapeHtml(data.hearAbout);
	const msg =
		data.message.trim() === '' ? '—' : escapeHtml(data.message).replace(/\n/g, '<br/>');

	const { error } = await resend.emails.send({
		from: `Website Contact Form <noreply@${COMPANY_DATA.DOMAIN}>`,
		to: [COMPANY_DATA.EMAIL],
		subject,
		html: `
			<p><strong>First name:</strong> ${escapeHtml(data.firstName)}</p>
			<p><strong>Last name:</strong> ${escapeHtml(data.lastName)}</p>
			<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
			<p><strong>Phone:</strong> ${data.phone.trim() === '' ? '—' : escapeHtml(data.phone)}</p>
			<p><strong>City / location:</strong> ${escapeHtml(data.city)}</p>
			<p><strong>How they heard about us:</strong> ${hear}</p>
			<p><strong>Message:</strong><br/>${msg}</p>
		`
	});

	if (error) {
		return {
			success: false,
			message: error.message,
			data: null
		};
	}

	return {
		success: true,
		message: "You're on the list — we'll be in touch within 24 hours.",
		data: null
	};
});
