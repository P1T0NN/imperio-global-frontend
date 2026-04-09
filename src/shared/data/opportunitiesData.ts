// CONFIG
import { COMPANY_DATA } from "../constants";

export type typesOpportunity = {
	id: string;
	title: string;
	location: string;
	requirement: string;
	summary: string;
	growthPath: string;
};

export const opportunitiesData: typesOpportunity[] = [
	{
		id: 'marketing-assistant',
		title: 'Marketing Assistant',
		location: COMPANY_DATA.REGISTERED_OFFICE,
		requirement: 'No experience required',
		summary: 'Support campaign execution, learn marketing fundamentals, work with national brands',
		growthPath: 'Marketing Assistant → Team Lead → Manager',
	},
	{
		id: 'paid-internship',
		title: 'Paid Internship',
		location: COMPANY_DATA.REGISTERED_OFFICE,
		requirement: 'Students & recent grads welcome',
		summary: 'Hands-on learning, real responsibility, mentorship from day one',
		growthPath: 'Potential for full-time offer',
	},
	{
		id: 'account-executive',
		title: 'Account Executive',
		location: COMPANY_DATA.REGISTERED_OFFICE,
		requirement: '1+ year preferred, not required',
		summary: 'Manage client relationships, drive sales growth, develop strategic partnerships',
		growthPath: 'Senior Account Executive → Sales Manager',
	},
	{
		id: 'sales-associate',
		title: 'Sales Associate',
		location: COMPANY_DATA.REGISTERED_OFFICE,
		requirement: 'No experience required',
		summary: 'Learn sales fundamentals, build client relationships, support team goals',
		growthPath: 'Sales Representative → Account Executive',
	},
];
