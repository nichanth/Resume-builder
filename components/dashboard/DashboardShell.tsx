'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  HomeIcon, TemplateIcon, SettingsIcon,
  PlusIcon, ArrowIcon, TrashIcon, DownloadIcon, CopyIcon,
  ClockIcon, ZapIcon, FileTextIcon, BarChartIcon, LayersIcon, MenuDotsIcon,
} from '@/components/shared/Icons';
import { UpgradeModal } from './UpgradeModal';

// ─── Types ────────────────────────────────────────────────────────────────────

type ResumeStatus = 'draft' | 'ready' | 'exported';
type ThumbStyle = 'th-indigo' | 'th-violet' | 'th-slate';

interface DashResume {
  id: string;
  title: string;
  status: ResumeStatus;
  thumbStyle: ThumbStyle;
  editedAt: string;
  template: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_RESUMES: DashResume[] = [
  {
    id: '1',
    title: 'Software Engineer Resume',
    status: 'ready',
    thumbStyle: 'th-indigo',
    editedAt: '2 hours ago',
    template: 'Minimal Clean',
  },
  {
    id: '2',
    title: 'Full Stack Developer CV',
    status: 'draft',
    thumbStyle: 'th-violet',
    editedAt: 'Yesterday',
    template: 'Executive Navy',
  },
  {
    id: '3',
    title: 'Senior Product Manager',
    status: 'exported',
    thumbStyle: 'th-slate',
    editedAt: '3 days ago',
    template: 'Modern Split',
  },
];

// ─── Resume thumbnail ─────────────────────────────────────────────────────────

function ResumeThumbnail({ style }: { style: ThumbStyle }) {
  return (
    <div className={`dcard-thumb ${style}`}>
      <div className="dthumb-accent" />
      <div className="dthumb-sub" />
      <div className="dthumb-div" />
      <div className="dthumb-sec" />
      <div className="dthumb-line l90" />
      <div className="dthumb-line l78" />
      <div className="dthumb-line l85" />
      <div className="dthumb-line l62" />
      <div className="dthumb-gap" />
      <div className="dthumb-sec" />
      <div className="dthumb-line l90" />
      <div className="dthumb-line l70" />
      <div className="dthumb-line l85" />
      <div className="dthumb-gap" />
      <div className="dthumb-sec" />
      <div className="dthumb-line l78" />
      <div className="dthumb-line l90" />
      <div className="dthumb-line l50" />
      <div className="dthumb-gap" />
      <div className="dthumb-sec" />
      <div className="dthumb-line l85" />
      <div className="dthumb-line l62" />
      <div className="dthumb-line l78" />
    </div>
  );
}

// ─── Card menu ────────────────────────────────────────────────────────────────

function CardMenu({ id, onDelete }: { id: string; onDelete: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    setTimeout(() => document.addEventListener('mousedown', h), 0);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);

  return (
    <div className="dcard-menu-wrap" ref={ref}>
      <button
        className="dcard-menu-btn"
        onClick={(e) => { e.stopPropagation(); setOpen(v => !v); }}
        aria-label="Resume options"
      >
        <MenuDotsIcon />
      </button>
      {open && (
        <div className="dcard-menu-dropdown">
          <button className="dcard-menu-item" onClick={(e) => { e.stopPropagation(); setOpen(false); }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M2.5 9.5L9 3l3.5 3.5-6.5 6.5H2.5V9.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
            </svg>
            Edit
          </button>
          <button className="dcard-menu-item" onClick={(e) => { e.stopPropagation(); setOpen(false); }}>
            <CopyIcon /> Duplicate
          </button>
          <button className="dcard-menu-item" onClick={(e) => { e.stopPropagation(); setOpen(false); }}>
            <DownloadIcon /> Download PDF
          </button>
          <div className="ddrop-divider" />
          <button
            className="dcard-menu-item dmenu-danger"
            onClick={(e) => { e.stopPropagation(); onDelete(id); setOpen(false); }}
          >
            <TrashIcon /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ResumeStatus }) {
  const labels: Record<ResumeStatus, string> = {
    draft: 'Draft',
    ready: 'Ready',
    exported: 'Exported',
  };
  return (
    <span className={`dstatus stt-${status}`}>
      <span className="dstatus-dot" />
      {labels[status]}
    </span>
  );
}

// ─── Empty state illustration ─────────────────────────────────────────────────

function EmptyIllo() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className="dempty-illo">
      {/* Background circle */}
      <circle cx="60" cy="60" r="56" fill="#ECEDF8" />
      {/* Document shadow */}
      <rect x="38" y="26" width="46" height="62" rx="5" fill="#D5D7F0" />
      {/* Document */}
      <rect x="34" y="22" width="46" height="62" rx="5" fill="white" />
      {/* Lines */}
      <rect x="42" y="34" width="20" height="6" rx="2" fill="#6366F1" fillOpacity="0.85" />
      <rect x="42" y="44" width="13" height="3" rx="1.5" fill="#6366F1" fillOpacity="0.3" />
      <rect x="42" y="52" width="9" height="2.5" rx="1.25" fill="#6366F1" fillOpacity="0.45" />
      <rect x="42" y="57" width="30" height="2.5" rx="1.25" fill="#DDE0F7" />
      <rect x="42" y="62" width="26" height="2.5" rx="1.25" fill="#DDE0F7" />
      <rect x="42" y="67" width="28" height="2.5" rx="1.25" fill="#DDE0F7" />
      <rect x="42" y="75" width="9" height="2.5" rx="1.25" fill="#6366F1" fillOpacity="0.45" />
      <rect x="42" y="80" width="24" height="2.5" rx="1.25" fill="#DDE0F7" />
      <rect x="42" y="85" width="30" height="2.5" rx="1.25" fill="#DDE0F7" />
      {/* Plus badge */}
      <circle cx="82" cy="84" r="16" fill="white" />
      <circle cx="82" cy="84" r="13" fill="#6366F1" />
      <path d="M82 78v12M76 84h12" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  );
}

// ─── Avatar dropdown ──────────────────────────────────────────────────────────

function AvatarDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    setTimeout(() => document.addEventListener('mousedown', h), 0);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);

  return (
    <div className="davatar-wrap" ref={ref}>
      <button className="davatar" onClick={() => setOpen(v => !v)} aria-label="User menu">
        A
      </button>
      {open && (
        <div className="dav-dropdown">
          <div className="dav-head">
            <div className="dav-name">Arun Kumar</div>
            <div className="dav-email">arun@example.com</div>
          </div>
          <button className="ddropdown-item" onClick={() => setOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
              <path d="M3 13c.5-2.2 2.5-3.5 5-3.5s4.5 1.3 5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
            Profile
          </button>
          <button className="ddropdown-item" onClick={() => setOpen(false)}>
            <SettingsIcon /> Settings
          </button>
          <div className="ddrop-divider" />
          <button className="ddropdown-item ddanger" onClick={() => setOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M11 8H3m0 0l3-3M3 8l3 3M8.5 4.5V3.5A1.5 1.5 0 0110 2h3a1.5 1.5 0 011.5 1.5v9A1.5 1.5 0 0113 14h-3a1.5 1.5 0 01-1.5-1.5v-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main shell ───────────────────────────────────────────────────────────────

export function DashboardShell() {
  const [resumes, setResumes] = useState<DashResume[]>(MOCK_RESUMES);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeTrigger, setUpgradeTrigger] = useState<'generation' | 'template'>('generation');

  useEffect(() => {
    document.body.classList.add('page-dashboard');
    return () => document.body.classList.remove('page-dashboard');
  }, []);

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }, []);

  const deleteResume = (id: string) => {
    setResumes(prev => prev.filter(r => r.id !== id));
  };

  const exportCount = resumes.filter(r => r.status === 'exported').length;

  return (
    <>
      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <nav className="dnav">
        <div className="dnav-inner">
          <Link href="/" className="dbrand">
            <span className="dbrand-mark" />
            Vellum
          </Link>

          <div className="dnav-links">
            <Link href="/dashboard" className="dnav-link active">
              <HomeIcon /> Dashboard
            </Link>
            <Link href="/templates" className="dnav-link">
              <TemplateIcon /> Templates
            </Link>
            <Link href="/settings" className="dnav-link">
              <SettingsIcon /> Settings
            </Link>
          </div>

          <div className="dnav-right">
            <div className="dcredit-pill">
              <span className="dcredit-dot" />
              1 free resume remaining
            </div>
            <AvatarDropdown />
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <div className="dhero">
        <div className="dhero-inner">
          <div className="dhero-left">
            <h1 className="dgreeting">{greeting}, Arun 👋</h1>
            <p className="dhero-sub">You have 1 free resume generation remaining.</p>
            <div className="dhero-actions">
                  <button
                className="dbtn-primary"
                onClick={() => { setUpgradeTrigger('generation'); setUpgradeOpen(true); }}
              >
                <PlusIcon /> Create New Resume
              </button>
              <Link href="/templates">
                <button className="dbtn-outline">
                  Browse Templates <ArrowIcon />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats strip ─────────────────────────────────────────────────── */}
      <div className="dstats">
        <div className="dstat">
          <div className="dstat-icon si"><FileTextIcon /></div>
          <div>
            <div className="dstat-label">Resumes Created</div>
            <div className="dstat-val">{resumes.length}</div>
          </div>
        </div>
        <div className="dstat">
          <div className="dstat-icon sv"><BarChartIcon /></div>
          <div>
            <div className="dstat-label">Exports</div>
            <div className="dstat-val">{exportCount}</div>
          </div>
        </div>
        <div className="dstat">
          <div className="dstat-icon sa"><LayersIcon /></div>
          <div>
            <div className="dstat-label">Templates Unlocked</div>
            <div className="dstat-val">0</div>
          </div>
        </div>
      </div>

      {/* ── Resume grid ─────────────────────────────────────────────────── */}
      <main className="dmain">
        <div className="dsection-head">
          <div className="dsection-title">
            Your Resumes
            <span className="dcount-badge">{resumes.length}</span>
          </div>
          <button
            className="dbtn-primary"
            style={{ height: 36, padding: '0 14px', fontSize: 13 }}
            onClick={() => { setUpgradeTrigger('generation'); setUpgradeOpen(true); }}
          >
            <PlusIcon /> New
          </button>
        </div>

        <div className="dresume-grid">
          {resumes.length === 0 ? (
            <div className="dempty">
              <EmptyIllo />
              <p className="dempty-title">You haven&apos;t created a resume yet</p>
              <p className="dempty-sub">Build your first AI-powered resume in minutes.</p>
              <Link href="/builder">
                <button className="dempty-cta">
                  Create your first resume <ArrowIcon />
                </button>
              </Link>
            </div>
          ) : (
            resumes.map((r) => (
              <div key={r.id} className="dresume-card">
                <ResumeThumbnail style={r.thumbStyle} />
                <div className="dcard-body">
                  <div className="dcard-top">
                    <span className="dcard-title">{r.title}</span>
                    <CardMenu id={r.id} onDelete={deleteResume} />
                  </div>
                  <div className="dcard-footer">
                    <StatusBadge status={r.status} />
                    <span className="dcard-time">
                      <ClockIcon /> {r.editedAt}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* ── Upgrade banner ──────────────────────────────────────────────── */}
      <div className="dupgrade">
        <div className="dupgrade-inner">
          <div className="dupgrade-left">
            <div className="dupgrade-icon">
              <ZapIcon width={20} height={20} />
            </div>
            <div>
              <div className="dupgrade-title">Unlock unlimited resumes &amp; pro templates</div>
              <div className="dupgrade-sub">
                Get PDF + DOCX exports, AI edits, and 20+ premium designs.
              </div>
            </div>
          </div>
          <button
            className="dupgrade-btn"
            onClick={() => { setUpgradeTrigger('generation'); setUpgradeOpen(true); }}
          >
            Upgrade to Pro <ArrowIcon />
          </button>
        </div>
      </div>

      {/* ── Upgrade modal ───────────────────────────────────────────────── */}
      <UpgradeModal
        isOpen={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        trigger={upgradeTrigger}
      />
    </>
  );
}
