import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;

// ─── Landing icons ────────────────────────────────────────────────────────────

export const ArrowIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M3.5 8h9m0 0L8.5 4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M3 8.5L6.5 12L13 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DashIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const SparkleIcon = (p: P) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" fill="currentColor"/>
    <path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6L15.5 18.5l2.6-.9L19 15z" fill="currentColor" opacity="0.7"/>
  </svg>
);

export const TemplateIcon = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3.5 9h17M9 9v11.5" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export const ChatIcon = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M4 6.5C4 5.4 4.9 4.5 6 4.5h12c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2h-7l-4 3.5v-3.5h-1c-1.1 0-2-.9-2-2v-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="9" cy="10.5" r="1" fill="currentColor"/>
    <circle cx="12" cy="10.5" r="1" fill="currentColor"/>
    <circle cx="15" cy="10.5" r="1" fill="currentColor"/>
  </svg>
);

export const ExportIcon = (p: P) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}>
    <path d="M12 3v12m0 0l-4-4m4 4l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const GithubIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.15v3.18c0 .31.21.66.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
  </svg>
);

// ─── Builder icons ─────────────────────────────────────────────────────────────

export const SendIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M2.5 8L13.5 2.5L11 13.5L7.5 9L2.5 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M7.5 9L11 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const BackIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M12.5 8h-9m0 0L7.5 4m-4 4l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const SparkleSmIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>
  </svg>
);

export const UserIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M3 13c0.5-2.2 2.5-3.5 5-3.5s4.5 1.3 5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const MenuDotsIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" {...p}>
    <circle cx="4" cy="8" r="1.3"/>
    <circle cx="8" cy="8" r="1.3"/>
    <circle cx="12" cy="8" r="1.3"/>
  </svg>
);

export const MicIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}>
    <rect x="6" y="2.5" width="4" height="7" rx="2" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M3.5 7.5a4.5 4.5 0 009 0M8 12v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const AttachIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M10 4l-5 5a2.5 2.5 0 003.5 3.5l5.5-5.5a3.5 3.5 0 00-5-5L3.5 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ─── Editor icons ──────────────────────────────────────────────────────────────

export const DragIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" {...p}>
    <circle cx="6" cy="3.5" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="6" cy="12.5" r="1"/>
    <circle cx="10" cy="3.5" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="10" cy="12.5" r="1"/>
  </svg>
);

export const ChevIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const XIcon = (p: P) => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const TrashIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M3 4.5h10M6.5 4.5v-1A1 1 0 017.5 2.5h1A1 1 0 019.5 3.5v1M5 4.5l.5 8.5a1 1 0 001 1h3a1 1 0 001-1L11 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

export const UndoIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 7h6.5a3 3 0 010 6H8M4 7l3-3M4 7l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const RedoIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M12 7H5.5a3 3 0 000 6H8M12 7L9 4M12 7L9 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DownloadIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ShareIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="11.5" cy="3.5" r="1.7" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="4" cy="8" r="1.7" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="11.5" cy="12.5" r="1.7" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M5.5 7L10 4.5M5.5 9L10 11.5" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

export const LockIcon = (p: P) => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
    <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);

// ─── Section icons (editor sidebar) ───────────────────────────────────────────

export const UserSectionIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M3 13c.5-2.2 2.5-3.5 5-3.5s4.5 1.3 5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const DocIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 2.5h6L13 5.5V13a.5.5 0 01-.5.5h-9A.5.5 0 013 13V3a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M5.5 6.5h5M5.5 9h5M5.5 11.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

export const BriefIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <rect x="2.5" y="5" width="11" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M6 5V4a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

export const CapIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M1.5 6L8 3l6.5 3L8 9 1.5 6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="M4 8v3.5c1 .8 2.4 1.5 4 1.5s3-.7 4-1.5V8" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

export const BoltIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M9 1.5L3 9h4l-1 5.5L13 7H9l0-5.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);

export const AwardIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="6.5" r="3.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M5.5 9.5L4.5 14l3.5-2 3.5 2-1-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);

export const CertIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <rect x="2.5" y="3" width="11" height="7.5" rx="1" stroke="currentColor" strokeWidth="1.3"/>
    <circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M6.5 12l1.5 2 1.5-2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
);

export const GlobeIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M2.5 8h11M8 2.5c1.6 1.6 2.5 3.5 2.5 5.5S9.6 13.4 8 13.5c-1.6 0-2.5-1.9-2.5-3.9S6.4 4.1 8 2.5z" stroke="currentColor" strokeWidth="1.3"/>
  </svg>
);

// ─── Gallery icons ─────────────────────────────────────────────────────────────

export const SearchIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export const EyeIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M1.5 8C2.8 5 5 3.5 8 3.5s5.2 1.5 6.5 4.5c-1.3 3-3.5 4.5-6.5 4.5S2.8 11 1.5 8z" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);

export const ChevSmIcon = (p: P) => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ─── Dashboard icons ───────────────────────────────────────────────────────────

export const HomeIcon = (p: P) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M2 7L8 2l6 5v7a.5.5 0 01-.5.5h-4v-4H6.5v4h-4A.5.5 0 012 14V7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
);

export const SettingsIcon = (p: P) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const CopyIcon = (p: P) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}>
    <rect x="5.5" y="5.5" width="8" height="9" rx="1" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M10.5 5.5V4a1 1 0 00-1-1H3a1 1 0 00-1 1v7.5a1 1 0 001 1h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);

export const ClockIcon = (p: P) => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}>
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M8 5v3l2 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ZapIcon = (p: P) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...p}>
    <path d="M9 1.5L3.5 9H8L7 14.5L12.5 7H8L9 1.5z" fill="currentColor"/>
  </svg>
);

export const FileTextIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" {...p}>
    <path d="M5 3.5h7.5L16 7v10a.5.5 0 01-.5.5h-11A.5.5 0 014 17V4a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M12.5 3.5V7H16M7 9.5h6M7 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const BarChartIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" {...p}>
    <rect x="3" y="11" width="3.5" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="8.25" y="7" width="3.5" height="10" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="13.5" y="3" width="3.5" height="14" rx="1" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);

export const LayersIcon = (p: P) => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" {...p}>
    <path d="M10 3L17 7l-7 4L3 7l7-4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M3 11l7 4 7-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
