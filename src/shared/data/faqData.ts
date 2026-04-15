import { COMPANY_DATA } from '../constants';

export const faqData = [
    {
        value: 'skills',
        question: 'What skills are required for someone to be successful in the company?',
        answer:
            "Success in our company comes down to coachability, communication, a strong work ethic, and a positive attitude.\n\nWe provide the training, we're looking for individuals who are motivated to grow and take advantage of the opportunity.",
    },
    {
        value: 'training',
        question: 'What training is provided?',
        answer:
            'We provide ongoing training in communication, leadership, sales, and personal development to support both professional and personal growth.',
    },
    {
        value: 'difference',
        question: 'What makes Imperio Global different? 🌍',
        answer:
            'Our focus on growth, mentorship, and promoting from within creates an environment where individuals can develop skills and build long-term careers.',
    },
    {
        value: 'team',
        question: 'Is this a team environment? 🤝',
        answer:
            'Yes. We pride ourselves on having a supportive team culture where individuals help each other grow and succeed.',
    },
    {
        value: 'location',
        question: 'Where are you based? Do I need to travel?',
        answer:
            `Our main office is in ${COMPANY_DATA.REGISTERED_OFFICE} (Rochester is in western New York State — not New York City). Some roles may include travel; we’ll discuss that with you — it’s not a requirement from day one.`,
    },
] as const;
