// CONFIG
import { PAGE_ENDPOINTS } from '@/shared/constants';

class HeaderClass {
	menuOpen = $state(false);
}

export const headerClass = new HeaderClass();

export const mobileLinks = [
	{ label: 'How it works', href: `/#how-it-works` },
	{ label: 'FAQ', href: `${PAGE_ENDPOINTS.FAQ}` },
	{ label: 'Contact', href: `${PAGE_ENDPOINTS.CONTACT}` },
] as const;
