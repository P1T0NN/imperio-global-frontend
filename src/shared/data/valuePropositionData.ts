// LUCIDE ICONS
import GraduationCap from '@lucide/svelte/icons/graduation-cap';
import Globe from '@lucide/svelte/icons/globe';

import type { Component } from 'svelte';

type ValuePropositionEntry = {
	step: string;
	title: string;
	body: string;
	stat: string;
	statLabel: string;
	kicker?: string;
	Icon?: Component<{ class?: string; strokeWidth?: number }>;
};

export const valuePropositionData: ValuePropositionEntry[] = [
    {
        step: '01',
        kicker: 'Build the skill',
        Icon: GraduationCap,
        title: 'World-Class Training — Included',
        body: "You'll be guided by people who've built careers from scratch — just like you. Our structured programme covers everything: sales psychology, client communication, and personal development. No experience required — just the drive to learn.",
        stat: 'Included',
        statLabel: 'Full training programme',
    },
    {
        step: '02',
        title: 'Earnings That Scale With Results',
        body: "How much you earn is tied to what you deliver — clear expectations, no politics, no mystery pay bands. People who show up and apply themselves see their income grow with their impact, often ahead of typical entry-level roles elsewhere. How far you go is up to you.",
        stat: 'Results-led',
        statLabel: 'Income grows with impact',
    },
    {
        step: '03',
        kicker: 'Own the trajectory',
        Icon: Globe,
        title: 'A Real Career Path',
        body: "Imperio Global isn't a dead-end role. We develop people into team leaders, managers, and directors — many within 12 months. If you're prepared to grow, we're prepared to invest in you.",
        stat: 'Growth',
        statLabel: 'Leadership & management track',
    },
];