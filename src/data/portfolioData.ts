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
  imageSrc?: string;
  liveUrl?: string;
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

export const ALL_PROJECTS: ProjectShowcaseItem[] = [
  {
    id: 'happikonnect',
    tag: 'SaaS:',
    title: 'HappiKonnect',
    year: '2026',
    category: 'Web & App Development',
    gradient: 'linear-gradient(180deg, #0EA5E9 0%, #0284C7 48%, #1D4ED8 100%)',
    shadowColor: '0 24px 48px -16px rgba(14, 165, 233, 0.3)',
    outcome: '99.8% DND-Bypass Delivery',
    summary:
      'Automated customer retention and birthday marketing platform for Nigerian retail businesses—turning one-time shoppers into repeat regulars with scheduled SMS/WhatsApp wishes and VIP loyalty perks.',
    challenge:
      'Local pharmacies, boutiques, and restaurants struggled to capture customer birthdays or send reliable automated greetings without manual spreadsheets.',
    solution:
      'Built a full-stack web dashboard and mobile app with QR opt-in standees, automated 9:00 AM WAT birthday dispatches, and Paystack subscription billing.',
    stack: ['React', 'TypeScript', 'Expo', 'Supabase', 'Paystack'],
    metrics: [
      { label: 'Delivery Rate', value: '99.8%' },
      { label: 'Active Stores', value: '1,420+' },
      { label: 'Repeat Traffic', value: '+35%' },
    ],
    variant: 'mindlink',
    imageSrc: '/HappiKonnect.png',
    liveUrl: 'https://happikonnect.com',
  },
  {
    id: 'profitabletradinghub',
    tag: 'Fintech:',
    title: 'Profitable Trading Hub',
    year: '2026',
    category: 'Interactive Frontend',
    gradient: 'linear-gradient(180deg, #F5B800 0%, #B45309 48%, #18181B 100%)',
    shadowColor: '0 24px 48px -16px rgba(245, 184, 0, 0.28)',
    outcome: 'Cohort Enrollment Platform',
    summary:
      'High-conversion dark-mode mentorship and education platform for forex and prop-firm traders, featuring cohort enrollment flows, video breakdowns, and structured curriculum.',
    challenge:
      'Traders needed a clear, trustworthy hub to understand structured risk-management frameworks and apply for monthly mentorship cohorts.',
    solution:
      'Crafted a responsive React 19 and TypeScript web app with editorial typography, interactive enrollment flows, and fast Vercel edge delivery.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    metrics: [
      { label: 'Lighthouse Perf', value: '98+' },
      { label: 'Enrollment Flow', value: '<2m' },
      { label: 'Mobile Ready', value: '100%' },
    ],
    variant: 'disputefox',
    imageSrc: '/profitabletradinghub.png',
    liveUrl: 'https://www.profitabletradinghub.org',
  },
  {
    id: 'radstocktimes',
    tag: 'Media:',
    title: 'Radstock Times',
    year: '2026',
    category: 'Web & App Development',
    gradient: 'linear-gradient(180deg, #EF4444 0%, #991B1B 48%, #111827 100%)',
    shadowColor: '0 24px 48px -16px rgba(239, 68, 68, 0.28)',
    outcome: 'Live Local News Portal',
    summary:
      'Digital news and community journalism platform covering Radstock and Midsomer Norton with a breaking-headlines ticker, category feeds, and dark/light reading modes.',
    challenge:
      'Readers needed a fast, readable local news hub organized across community, editorial, opinion, and heritage sections on any device.',
    solution:
      'Delivered a structured editorial layout with live headline tickers, popular-news sidebars, search, and accessible typography controls.',
    stack: ['WordPress', 'Custom Theme', 'JavaScript', 'CSS3', 'SEO'],
    metrics: [
      { label: 'Sections', value: '6+' },
      { label: 'Reading Modes', value: 'Light/Dark' },
      { label: 'Live Status', value: 'Production' },
    ],
    variant: 'notesphere',
    imageSrc: '/radstocktimes.png',
    liveUrl: 'https://radstocktimes.co.uk',
  },
  {
    id: 'jfcfunerals',
    tag: 'Service:',
    title: 'JFC Funerals',
    year: '2026',
    category: 'Interactive Frontend',
    gradient: 'linear-gradient(180deg, #6B8E73 0%, #34543D 48%, #1B3624 100%)',
    shadowColor: '0 24px 48px -16px rgba(52, 84, 61, 0.3)',
    outcome: '24/7 Inquiry & Hotline Flow',
    summary:
      'Compassionate funeral and memorial care website designed with calm sage-green palettes, clear serif typography, and immediate 24/7 hotline and online inquiry access.',
    challenge:
      'Families in urgent need required a dignified, easy-to-navigate site where they could reach the care team immediately without friction.',
    solution:
      'Built a serene, responsive web experience featuring prominent 24/7 hotline actions, gallery views, and streamlined online inquiry forms.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    metrics: [
      { label: 'Hotline Access', value: '1-Click' },
      { label: 'Inquiry Flow', value: '24/7' },
      { label: 'Accessibility', value: 'High' },
    ],
    variant: 'taskflow',
    imageSrc: '/jfcfunerals.png',
    liveUrl: 'https://jfcfunerals.vercel.app/',
  },
  {
    id: 'lavendearbeauty',
    tag: 'Beauty:',
    title: 'Lavendear Beauty',
    year: '2026',
    category: 'Web & App Development',
    gradient: 'linear-gradient(180deg, #A855F7 0%, #6D28D9 48%, #3B0764 100%)',
    shadowColor: '0 24px 48px -16px rgba(168, 85, 247, 0.3)',
    outcome: 'Online Booking & Showcase',
    summary:
      'Luxury hair extensions and beauty brand website featuring rich editorial hero visuals, service exploration, and direct appointment booking.',
    challenge:
      'The brand needed an elevated digital storefront to showcase premium extension services and convert visitors into booked appointments.',
    solution:
      'Designed and built a bold, mobile-responsive web presence with clear service navigation and prominent Book Now conversion paths.',
    stack: ['Web Design', 'Frontend UI', 'Responsive Layout', 'Booking Flow'],
    metrics: [
      { label: 'Booking CTA', value: 'Above Fold' },
      { label: 'Multi-Language', value: 'Ready' },
      { label: 'Responsive', value: '100%' },
    ],
    variant: 'notesphere',
    imageSrc: '/lavendearbeauty.png',
    liveUrl: 'https://www.lavendearbeauty.de',
  },
];

export const FEATURED_PROJECTS: ProjectShowcaseItem[] = ALL_PROJECTS.slice(0, 4);
