import type {
  BuilderResume,
  Resume,
  TemplateItem,
  ColorOption,
  PersonaConfig,
  ThemeConfig,
  FontConfig,
  SpacingConfig,
  PaletteConfig,
  PricingPlan,
  HowStep,
} from './types';

// ─── Landing ───────────────────────────────────────────────────────────────

export const PALETTES: Record<string, PaletteConfig> = {
  'cyan-violet': {
    accent: '#67E8F9',
    accentGlow: '103, 232, 249',
    accent2: '#A78BFA',
    accent2Glow: '167, 139, 250',
    label: 'Cyan × Violet',
  },
  'lime-violet': {
    accent: '#BEF264',
    accentGlow: '190, 242, 100',
    accent2: '#C084FC',
    accent2Glow: '192, 132, 252',
    label: 'Lime × Violet',
  },
  'orange-pink': {
    accent: '#FB923C',
    accentGlow: '251, 146, 60',
    accent2: '#F472B6',
    accent2Glow: '244, 114, 182',
    label: 'Ember',
  },
  'mint-blue': {
    accent: '#6EE7B7',
    accentGlow: '110, 231, 183',
    accent2: '#60A5FA',
    accent2Glow: '96, 165, 250',
    label: 'Mint × Sky',
  },
};

export const HOW_STEPS: HowStep[] = [
  {
    n: '01',
    title: 'Choose a template',
    desc: 'Start from 24 hand-crafted templates designed by ex-Apple, Linear and Stripe designers. All ATS-safe.',
    illo: 'template',
  },
  {
    n: '02',
    title: 'Chat with AI',
    desc: 'Describe your role, paste a job posting, or just talk. Vellum drafts, rewrites and tightens every line.',
    illo: 'chat',
  },
  {
    n: '03',
    title: 'Export & apply',
    desc: 'Download as PDF, DOCX, or a public link. One-click tailoring for every job you apply to.',
    illo: 'export',
  },
];

export const LANDING_TEMPLATES = [
  { name: 'Monolith', tag: 'Editorial', variant: 'monolith' },
  { name: 'Splash', tag: 'Bold', variant: 'splash' },
  { name: 'Atlas', tag: 'Two-column', variant: 'twocol' },
  { name: 'Console', tag: 'Technical', variant: 'mono' },
  { name: 'Romano', tag: 'Creative', variant: 'editorial' },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Free',
    price: '$0',
    unit: '/forever',
    tag: 'Get your first resume out the door.',
    features: [
      { ok: true, text: '1 resume, 3 templates' },
      { ok: true, text: 'AI drafting (50 messages/mo)' },
      { ok: true, text: 'PDF export with watermark' },
      { ok: false, text: 'Cover letters' },
      { ok: false, text: 'Job tailoring' },
    ],
    cta: 'Start free',
  },
  {
    name: 'Pay-per-use',
    price: '$4.99',
    unit: '/resume',
    tag: 'Pay only when you actually apply.',
    features: [
      { ok: true, text: 'Unlimited templates' },
      { ok: true, text: 'Unlimited AI per resume' },
      { ok: true, text: 'No watermark · all formats' },
      { ok: true, text: '1 cover letter included' },
      { ok: false, text: 'Job-posting tailoring' },
    ],
    cta: 'Buy a credit',
  },
  {
    name: 'Pro',
    price: '$12.99',
    unit: '/month',
    tag: 'For active job-seekers and career-switchers.',
    features: [
      { ok: true, text: 'Unlimited resumes & cover letters' },
      { ok: true, text: 'Auto-tailor for any job posting' },
      { ok: true, text: 'Linkedin & portfolio sync' },
      { ok: true, text: 'Priority AI · advanced models' },
      { ok: true, text: 'Recruiter-ready public link' },
    ],
    cta: 'Start 7-day trial',
    featured: true,
  },
];

// ─── Builder ───────────────────────────────────────────────────────────────

export const INITIAL_BUILDER_RESUME: BuilderResume = {
  name: 'Eliza Mendoza',
  role: 'Senior Product Designer',
  location: 'Brooklyn, NY',
  email: 'eliza@mail.co',
  phone: '+1 (917) 555 0142',
  portfolio: 'elizamen.design',
  summaryState: 'skeleton',
  summary: null,
  experience: [
    {
      id: 'linear',
      company: 'Linear',
      role: 'Senior Product Designer',
      dates: '2023 — Present',
      bullets: [],
      bulletsLoading: false,
      state: 'partial',
    },
  ],
  educationState: 'skeleton',
  education: [],
  skillsState: 'skeleton',
  skills: [],
};

export const BUILDER_STEP_LABELS: Record<number, string> = {
  3: 'Work Experience',
  4: 'Work Experience',
  5: 'Education',
  6: 'Skills',
  7: 'Summary',
  10: 'Review & Export',
};

// ─── Editor ────────────────────────────────────────────────────────────────

let _uidCounter = 100;
export const uid = () => `e${++_uidCounter}`;

export const INITIAL_EDITOR_RESUME: Resume = {
  title: 'Eliza Mendoza — Senior Product Designer',
  theme: 'classic-black',
  font: 'modern',
  spacing: 'normal',
  sections: [
    { id: 'sec-personal', type: 'personal', name: 'Personal Info', collapsed: false },
    { id: 'sec-summary', type: 'summary', name: 'Summary', collapsed: false },
    { id: 'sec-experience', type: 'experience', name: 'Experience', collapsed: false },
    { id: 'sec-education', type: 'education', name: 'Education', collapsed: true },
    { id: 'sec-skills', type: 'skills', name: 'Skills', collapsed: true },
  ],
  personal: {
    name: 'Eliza Mendoza',
    role: 'Senior Product Designer',
    location: 'Brooklyn, NY',
    email: 'eliza@mail.co',
    phone: '+1 (917) 555 0142',
    portfolio: 'elizamen.design',
    linkedin: 'linkedin.com/in/elizamen',
  },
  summary:
    'Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code.',
  experience: [
    {
      id: 'job-linear',
      company: 'Linear',
      role: 'Senior Product Designer',
      location: 'Remote',
      start: '2023',
      end: 'Present',
      bullets: [
        'Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads.',
        'Led redesign of the global navigation, improving task-switch time by 31% in user testing.',
      ],
    },
    {
      id: 'job-stripe',
      company: 'Stripe',
      role: 'Product Designer, Payments',
      location: 'San Francisco, CA',
      start: '2020',
      end: '2023',
      bullets: [
        'Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment.',
        'Owned design for the Subscriptions tab end-to-end through a major API change.',
      ],
    },
    {
      id: 'job-figma',
      company: 'Figma',
      role: 'Design Engineer',
      location: 'New York, NY',
      start: '2018',
      end: '2020',
      bullets: ['Built FigJam stickies prototype that shipped to GA the next quarter.'],
    },
  ],
  education: [
    {
      id: uid(),
      school: 'Rhode Island School of Design',
      degree: 'BFA, Graphic Design',
      field: '',
      dates: '2014 — 2018',
    },
  ],
  skills: ['Figma', 'Design Systems', 'Prototyping', 'Motion', 'SwiftUI', 'React', 'Design Strategy', 'A/B Testing'],
  certifications: [],
  projects: [],
  achievements: [],
  languages: [],
};

// ─── Editor Themes / Fonts / Spacing ──────────────────────────────────────

export const THEMES: Record<string, ThemeConfig> = {
  'classic-black': { accent: '#15171F', paper: '#FBFAF6', rule: '#E5E2D9', mute: '#6B6F7E', label: 'Classic' },
  navy: { accent: '#1E3A8A', paper: '#FFFFFF', rule: '#E5E5EA', mute: '#5B5F6E', label: 'Navy' },
  forest: { accent: '#14532D', paper: '#FBFAF6', rule: '#E5E2D9', mute: '#5B5F6E', label: 'Forest' },
  burgundy: { accent: '#7C2D2D', paper: '#FCFAF7', rule: '#E8DED4', mute: '#5B5F6E', label: 'Burgundy' },
  slate: { accent: '#475569', paper: '#FFFFFF', rule: '#E5E5EA', mute: '#5B5F6E', label: 'Slate' },
  'ink-blue': { accent: '#1E40AF', paper: '#FFFFFF', rule: '#E5E5EA', mute: '#5B5F6E', label: 'Ink Blue' },
};

export const FONTS: Record<string, FontConfig> = {
  modern: {
    display: '"Bricolage Grotesque", sans-serif',
    body: '"Geist", sans-serif',
    mono: '"Geist Mono", monospace',
    label: 'Modern',
  },
  editorial: {
    display: '"Instrument Serif", serif',
    body: '"Geist", sans-serif',
    mono: '"Geist Mono", monospace',
    label: 'Editorial',
  },
  classic: {
    display: '"Instrument Serif", serif',
    body: '"Instrument Serif", serif',
    mono: '"Geist Mono", monospace',
    label: 'Classic Serif',
  },
  mono: {
    display: '"Geist Mono", monospace',
    body: '"Geist Mono", monospace',
    mono: '"Geist Mono", monospace',
    label: 'Monospace',
  },
};

export const SPACING: Record<string, SpacingConfig> = {
  compact: { padTop: 40, padX: 48, gap: 12, sectionGap: 14, bullet: 11, name: 30 },
  normal: { padTop: 52, padX: 56, gap: 18, sectionGap: 18, bullet: 11.5, name: 34 },
  spacious: { padTop: 60, padX: 62, gap: 24, sectionGap: 24, bullet: 12, name: 38 },
};

// ─── Gallery ───────────────────────────────────────────────────────────────

export const GALLERY_COLORS: ColorOption[] = [
  { key: 'black', value: '#15171F', label: 'Black' },
  { key: 'navy', value: '#1E3A8A', label: 'Navy' },
  { key: 'forest', value: '#14532D', label: 'Forest' },
  { key: 'burgundy', value: '#7C2D2D', label: 'Burgundy' },
  { key: 'terra', value: '#B0563C', label: 'Terracotta' },
  { key: 'plum', value: '#5B3079', label: 'Plum' },
  { key: 'slate', value: '#475569', label: 'Slate' },
  { key: 'ink-blue', value: '#1E40AF', label: 'Ink Blue' },
];

export const colorOf = (k: string): string =>
  GALLERY_COLORS.find((c) => c.key === k)?.value ?? '#15171F';

export const GALLERY_CATEGORIES = ['All', 'Minimal', 'Creative', 'Executive', 'Technical', 'Academic'];
export const GALLERY_STYLES = ['Single column', 'Two column', 'Sidebar'];
export const GALLERY_TIERS = ['All', 'Free', 'Pro'];

export const PERSONAS_BY_CATEGORY: Record<string, PersonaConfig> = {
  Minimal: { name: 'Eliza Mendoza', role: 'Senior Product Designer', location: 'Brooklyn, NY' },
  Creative: { name: 'Priya Nair', role: 'Brand Designer', location: 'London, UK' },
  Executive: { name: 'Henry Whitford', role: 'VP Finance', location: 'New York' },
  Technical: { name: 'alex.kim', role: 'ML Engineer', location: 'Toronto' },
  Academic: { name: 'Dr. Naomi Ridley', role: 'Postdoctoral Researcher', location: 'Cambridge, UK' },
};

export const TEMPLATES: TemplateItem[] = [
  { id: 'monolith', name: 'Monolith', category: 'Minimal', style: 'Single column', color: 'black', tier: 'free', variant: 'minimal', popularity: 98 },
  { id: 'helix', name: 'Helix', category: 'Minimal', style: 'Single column', color: 'slate', tier: 'free', variant: 'minimal', popularity: 86 },
  { id: 'kepler', name: 'Kepler', category: 'Minimal', style: 'Single column', color: 'navy', tier: 'pro', variant: 'minimal', popularity: 91 },
  { id: 'block', name: 'Block', category: 'Minimal', style: 'Single column', color: 'black', tier: 'pro', variant: 'block', popularity: 88 },
  { id: 'avery', name: 'Avery', category: 'Minimal', style: 'Single column', color: 'forest', tier: 'pro', variant: 'block', popularity: 72 },
  { id: 'splash', name: 'Splash', category: 'Creative', style: 'Single column', color: 'plum', tier: 'pro', variant: 'splash', popularity: 84 },
  { id: 'ember', name: 'Ember', category: 'Creative', style: 'Single column', color: 'terra', tier: 'pro', variant: 'splash', popularity: 70 },
  { id: 'romano', name: 'Romano', category: 'Creative', style: 'Single column', color: 'burgundy', tier: 'pro', variant: 'editorial', popularity: 79 },
  { id: 'flora', name: 'Flora', category: 'Creative', style: 'Single column', color: 'forest', tier: 'free', variant: 'editorial', popularity: 65 },
  { id: 'capri', name: 'Capri', category: 'Creative', style: 'Single column', color: 'ink-blue', tier: 'pro', variant: 'splash', popularity: 58 },
  { id: 'whitford', name: 'Whitford', category: 'Executive', style: 'Single column', color: 'black', tier: 'pro', variant: 'classic', popularity: 76 },
  { id: 'oxford', name: 'Oxford', category: 'Executive', style: 'Single column', color: 'navy', tier: 'pro', variant: 'classic', popularity: 81 },
  { id: 'sterling', name: 'Sterling', category: 'Executive', style: 'Two column', color: 'black', tier: 'free', variant: 'twocol', popularity: 74 },
  { id: 'mercer', name: 'Mercer', category: 'Executive', style: 'Sidebar', color: 'slate', tier: 'pro', variant: 'sidebar-dark', popularity: 69 },
  { id: 'console', name: 'Console', category: 'Technical', style: 'Single column', color: 'black', tier: 'free', variant: 'mono', popularity: 90 },
  { id: 'compile', name: 'Compile', category: 'Technical', style: 'Single column', color: 'ink-blue', tier: 'pro', variant: 'mono', popularity: 83 },
  { id: 'atlas', name: 'Atlas', category: 'Technical', style: 'Two column', color: 'black', tier: 'free', variant: 'twocol', popularity: 87 },
  { id: 'vector', name: 'Vector', category: 'Technical', style: 'Sidebar', color: 'black', tier: 'pro', variant: 'sidebar-dark', popularity: 77 },
  { id: 'mei', name: 'Mei', category: 'Technical', style: 'Sidebar', color: 'forest', tier: 'pro', variant: 'sidebar-light', popularity: 62 },
  { id: 'cambridge', name: 'Cambridge', category: 'Academic', style: 'Single column', color: 'navy', tier: 'free', variant: 'academic', popularity: 71 },
  { id: 'ridley', name: 'Ridley', category: 'Academic', style: 'Single column', color: 'burgundy', tier: 'pro', variant: 'academic', popularity: 64 },
  { id: 'oxbridge', name: 'Oxbridge', category: 'Academic', style: 'Single column', color: 'forest', tier: 'pro', variant: 'academic', popularity: 56 },
  { id: 'wells', name: 'Wells', category: 'Academic', style: 'Sidebar', color: 'slate', tier: 'free', variant: 'sidebar-light', popularity: 60 },
  { id: 'nova', name: 'Nova', category: 'Minimal', style: 'Two column', color: 'ink-blue', tier: 'pro', variant: 'twocol', popularity: 75 },
];
