import { COMPANY_DATA } from '../constants';

export const faqData = [
    {
        value: 'experience',
        question: 'Do I really need no experience?',
        answer:
            "Genuinely, none. Our training programme starts from the ground up. We've found that people without bad habits are often our fastest learners. What matters is your attitude, not your CV.",
    },
    {
        value: 'schedule',
        question: 'Is this full-time or part-time?',
        answer:
            'We offer full-time positions within our Sales & Marketing division. This is a serious career opportunity — not a side hustle or an unsupported, results-only role with no training.',
    },
    {
        value: 'earning',
        question: 'How quickly can I start earning?',
        answer:
            "Most new starters see their first performance-based earnings within the first 2–3 weeks. Your income grows directly with your results — there's no waiting six months for a salary review.",
    },
    {
        value: 'location',
        question: 'Where are you based? Do I need to travel?',
        answer:
            `Our main office is in ${COMPANY_DATA.REGISTERED_OFFICE} (Rochester is in western New York State — not New York City). Some roles may include travel; we’ll discuss that with you — it’s not a requirement from day one.`,
    },
    {
        value: 'day',
        question: 'What does a typical day look like?',
        answer:
            "You'll begin with a morning team session, then spend time on direct, face-to-face marketing for our clients' brands, before reviewing performance as a team in the afternoon. It's structured, social, and fast-paced.",
    },
    {
        value: 'career',
        question: 'Is there a career path here?',
        answer:
            'Absolutely. We promote internally based on performance — not time served or qualifications. Many of our managers and directors started exactly where you would.',
    },
] as const;