// ─── Resume Data Types ─────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  portfolio?: string;
  linkedin?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  dates?: string;
  bullets: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field?: string;
  dates: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  year?: string;
}

export interface Project {
  id: string;
  name: string;
  year?: string;
  description?: string;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export type SectionType =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'projects'
  | 'achievements'
  | 'languages';

export interface ResumeSection {
  id: string;
  type: SectionType;
  name: string;
  collapsed?: boolean;
  hidden?: boolean;
  meta?: string;
}

export interface Resume {
  title: string;
  theme: string;
  font: string;
  spacing: string;
  sections: ResumeSection[];
  personal: PersonalInfo;
  summary?: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  certifications: Certification[];
  projects: Project[];
  achievements: string[];
  languages: Language[];
}

// ─── Builder Types ─────────────────────────────────────────────────────────

export type LoadState = 'skeleton' | 'filled';

export interface BuilderExperience {
  id: string;
  company: string;
  role: string;
  dates: string;
  bullets: string[];
  bulletsLoading: boolean;
  state: 'partial' | 'filled' | 'skeleton';
}

export interface BuilderEducation {
  school: string;
  degree: string;
  dates: string;
}

export interface BuilderResume {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  portfolio?: string;
  summaryState: LoadState;
  summary: string | null;
  experience: BuilderExperience[];
  educationState: LoadState;
  education: BuilderEducation[];
  skillsState: LoadState;
  skills: string[];
}

// ─── Chat Types ────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: 'ai' | 'user';
  kind?: 'suggest';
  text: string;
  streaming?: boolean;
}

export interface StepInfo {
  num: number;
  total: number;
  progress: number;
  label: string;
}

export interface GeneratingState {
  label: string;
}

export interface ChatChip {
  label: string;
}

export interface ChatRequest {
  messages: { role: string; content: string }[];
  resumeContext?: Partial<BuilderResume>;
}

export interface ChatStreamChunk {
  type: 'delta' | 'done' | 'error';
  content?: string;
  error?: string;
}

// ─── Gallery Types ─────────────────────────────────────────────────────────

export type TemplateTier = 'free' | 'pro';
export type TemplateVariant =
  | 'minimal'
  | 'splash'
  | 'sidebar-dark'
  | 'sidebar-light'
  | 'mono'
  | 'editorial'
  | 'classic'
  | 'twocol'
  | 'academic'
  | 'block';

export interface TemplateItem {
  id: string;
  name: string;
  category: string;
  style: string;
  color: string;
  tier: TemplateTier;
  variant: TemplateVariant;
  popularity: number;
}

export interface ColorOption {
  key: string;
  value: string;
  label: string;
}

export interface PersonaConfig {
  name: string;
  role: string;
  location: string;
}

// ─── Theme / Style Types ───────────────────────────────────────────────────

export interface ThemeConfig {
  accent: string;
  paper: string;
  rule: string;
  mute: string;
  label: string;
}

export interface FontConfig {
  display: string;
  body: string;
  mono: string;
  label: string;
}

export interface SpacingConfig {
  padTop: number;
  padX: number;
  gap: number;
  sectionGap: number;
  bullet: number;
  name: number;
}

export interface PaletteConfig {
  accent: string;
  accentGlow: string;
  accent2: string;
  accent2Glow: string;
  label: string;
}

// ─── Pricing ───────────────────────────────────────────────────────────────

export interface PricingFeature {
  ok: boolean;
  text: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  unit: string;
  tag: string;
  features: PricingFeature[];
  cta: string;
  featured?: boolean;
}

// ─── How It Works ──────────────────────────────────────────────────────────

export type StepIlloVariant = 'template' | 'chat' | 'export';

export interface HowStep {
  n: string;
  title: string;
  desc: string;
  illo: StepIlloVariant;
}
