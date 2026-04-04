// LIBRARIES
import * as v from 'valibot';

/**
 * Landing page application form — matches contact-section fields.
 */
export const contactFormSchema = v.object({
	firstName: v.pipe(
		v.string(),
		v.trim(),
		v.minLength(1, 'First name is required.'),
		v.maxLength(80, 'First name is too long.')
	),
	lastName: v.pipe(
		v.string(),
		v.trim(),
		v.minLength(1, 'Last name is required.'),
		v.maxLength(80, 'Last name is too long.')
	),
	email: v.pipe(
		v.string(),
		v.trim(),
		v.minLength(1, 'Email is required.'),
		v.email('Please enter a valid email address.')
	),
	phone: v.pipe(v.string(), v.maxLength(40, 'Phone number is too long.')),
	city: v.pipe(
		v.string(),
		v.trim(),
		v.minLength(1, 'City or location is required.'),
		v.maxLength(120, 'Location is too long.')
	),
	hearAbout: v.pipe(v.string(), v.maxLength(40)),
	message: v.pipe(v.string(), v.maxLength(100, 'Message must be at most 100 characters.'))
});

export type ContactFormInput = v.InferInput<typeof contactFormSchema>;
