export type DisciplineCategory =
  | 'All'
  | 'Web & App Development'
  | 'Interactive Frontend'
  | 'APIs & Architecture';

export interface ServicePillar {
  id: Exclude<DisciplineCategory, 'All'>;
  titleLine1: string;
  titleLine2: string;
  rotationClass: string;
  accentColor: string;
  glowColor: string;
  summary: string;
  deliverables: string[];
  timeline: string;
}

export interface ProjectShowcaseItem {
  id: string;
  tag: string;
  title: string;
  year: string;
  category: Exclude<DisciplineCategory, 'All'>;
  gradient: string;
  shadowColor: string;
  outcome: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  variant: 'mindlink' | 'disputefox' | 'notesphere' | 'taskflow';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'Web & App Development',
    titleLine1: 'Web & App',
    titleLine2: 'Development',
    rotationClass: 'md:rotate-[3.5deg]',
    accentColor: '#00C83C',
    glowColor: 'rgba(0, 200, 60, 0.22)',
    summary:
      'I build fast, conversion-focused web applications and cross-platform products from database schema to polished launch.',
    deliverables: [
      'Full-Stack Web Apps',
      'Mobile-Ready PWAs',
      'Checkout & Onboarding Flows',
      'Production Deployment',
    ],
    timeline: '3–6 weeks',
  },
  {
    id: 'Interactive Frontend',
    titleLine1: 'Interactive',
    titleLine2: 'Frontend',
    rotationClass: 'md:-rotate-[2.5deg]',
    accentColor: '#FF5A1F',
    glowColor: 'rgba(255, 90, 31, 0.22)',
    summary:
      'I craft tactile React & TypeScript interfaces with responsive state transitions that feel effortless and keep users engaged.',
    deliverables: [
      'React & TypeScript UI',
      '60fps Micro-Interactions',
      'Accessible Components',
      'Performance Tuning',
    ],
    timeline: '2–4 weeks',
  },
  {
    id: 'APIs & Architecture',
    titleLine1: 'APIs &',
    titleLine2: 'Architecture',
    rotationClass: 'md:rotate-[4.5deg]',
    accentColor: '#1E6BFF',
    glowColor: 'rgba(30, 107, 255, 0.22)',
    summary:
      'I engineer clean backend services, authentication, real-time data pipelines, and reusable component systems built to scale.',
    deliverables: [
      'REST & Realtime APIs',
      'Database Modeling',
      'Auth & Role Security',
      'Reusable UI Systems',
    ],
    timeline: '4–8 weeks',
  },
];

export const FEATURED_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'mindlink',
    tag: 'Health:',
    title: 'MindLink',
    year: '2026',
    category: 'Web & App Development',
    gradient: 'linear-gradient(180deg, #0066FF 0%, #0098B8 48%, #00DF42 100%)',
    shadowColor: '0 24px 48px -16px rgba(0, 175, 95, 0.28)',
    outcome: '+32% Patient Engagement',
    summary:
      'I designed and built a full-stack patient telemetry and mental wellness dashboard that unifies daily check-ins, clinician notes, and progress analytics in real time.',
    challenge:
      'Care teams were juggling disconnected spreadsheets and legacy portals, making it hard to spot mood trends or respond early.',
    solution:
      'I engineered an encrypted React + Node.js portal with live streak visualization, automated follow-up triggers, and HIPAA-conscious role controls.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { label: 'Weekly Active Users', value: '+32%' },
      { label: 'Check-in Speed', value: '18s' },
      { label: 'Clinician Prep Time', value: '-45%' },
    ],
    variant: 'mindlink',
  },
  {
    id: 'disputefox',
    tag: 'Fintech:',
    title: 'DisputeFox',
    year: '2026',
    category: 'APIs & Architecture',
    gradient: 'linear-gradient(180deg, #FBD028 0%, #98A49B 48%, #2E6BFF 100%)',
    shadowColor: '0 24px 48px -16px rgba(46, 107, 255, 0.28)',
    outcome: '3.2x Faster Resolution',
    summary:
      'I architected an automated chargeback and credit dispute management web app with live bureau scoring, evidence builders, and webhook pipelines.',
    challenge:
      'Merchants and analysts wasted hours compiling PDF evidence packets across payment gateways before dispute deadlines expired.',
    solution:
      'I built a unified Stripe & payment-webhook ingestion engine paired with a guided score dashboard and one-click evidence compilation.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe Webhooks', 'Prisma'],
    metrics: [
      { label: 'Win Rate Lift', value: '+27%' },
      { label: 'Resolution Speed', value: '3.2x' },
      { label: 'API Uptime', value: '99.98%' },
    ],
    variant: 'disputefox',
  },
  {
    id: 'notesphere',
    tag: 'Education:',
    title: 'NoteSphere',
    year: '2025',
    category: 'Interactive Frontend',
    gradient: 'linear-gradient(180deg, #FF0078 0%, #8626C8 48%, #0F46FF 100%)',
    shadowColor: '0 24px 48px -16px rgba(134, 38, 200, 0.28)',
    outcome: '60fps Live Collaboration',
    summary:
      'I crafted a spatial study workspace and collaborative note canvas where students organize visual boards, flashcards, and synced markdown summaries.',
    challenge:
      'Traditional note apps felt rigid for visual learners who wanted sticky-note freedom alongside structured lecture outlines.',
    solution:
      'I built a crisp WebSocket-synced canvas with instant keyboard shortcuts, optimistic state updates, and fluid drag-and-snap interactions.',
    stack: ['React', 'TypeScript', 'WebSockets', 'Motion', 'Redis'],
    metrics: [
      { label: 'Daily Retention', value: '+44%' },
      { label: 'Sync Latency', value: '<40ms' },
      { label: 'Student Rating', value: '4.9/5' },
    ],
    variant: 'notesphere',
  },
  {
    id: 'taskflow',
    tag: 'Productivity:',
    title: 'TaskFlow',
    year: '2025',
    category: 'Web & App Development',
    gradient: 'linear-gradient(180deg, #FF1276 0%, #FF384C 48%, #FF5E1E 100%)',
    shadowColor: '0 24px 48px -16px rgba(255, 62, 60, 0.28)',
    outcome: '+20% Team Velocity',
    summary:
      'I built an end-to-end sprint planning and customer-delivery platform featuring custom workflow automations, time budgets, and client-ready portals.',
    challenge:
      'Growing product agencies struggled to keep engineering sprints and client approvals aligned without switching between four separate tools.',
    solution:
      'I shipped a clean full-stack workspace combining interactive Kanban boards, automated milestone notifications, and live delivery metrics.',
    stack: ['React', 'Express', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { label: 'Delivery Velocity', value: '+20%' },
      { label: 'Status Meetings', value: '-55%' },
      { label: 'Active Workspaces', value: '1,400+' },
    ],
    variant: 'taskflow',
  },
];
