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
        body: "From day one, you'll be guided by people who've built careers from scratch just like you. Our structured programme covers everything — sales psychology, client communication, and personal development. No experience required, just the drive to learn.",
        stat: 'Included',
        statLabel: 'Full training programme',
    },
    {
        step: '02',
        title: 'Performance-Based Income',
        body: "Your income reflects your effort — not a manager's opinion or a fixed salary cap. Top performers on our team consistently earn beyond what many traditional graduate roles offer. The ceiling is yours to set.",
        stat: 'Merit-based',
        statLabel: 'Your effort drives earnings',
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