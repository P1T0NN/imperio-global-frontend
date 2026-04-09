// CONFIG
import { PAGE_ENDPOINTS } from '@/shared/constants';

class HeaderClass {
	menuOpen = $state(false);
}

export const headerClass = new HeaderClass();

export const mobileLinks = [
	{ label: 'About', href: `${PAGE_ENDPOINTS.ABOUT}` },
	{ label: 'Opportunities', href: `${PAGE_ENDPOINTS.OPPORTUNITIES}` },
	{ label: 'FAQ', href: `${PAGE_ENDPOINTS.FAQ}` },
	{ label: 'Contact', href: `${PAGE_ENDPOINTS.CONTACT}` },
] as const;

