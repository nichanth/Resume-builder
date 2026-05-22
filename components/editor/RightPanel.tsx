'use client';

import { useState, useRef, useEffect } from 'react';
import { ShareIcon, DownloadIcon, LockIcon } from '@/components/shared/Icons';
import { EditorPreview } from '@/components/resume/EditorPreview';
import type { Resume } from '@/lib/types';

interface RightPanelProps {
  resume: Resume;
}

export function RightPanel({ resume }: RightPanelProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!exportOpen) return;
    const click = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setExportOpen(false);
    };
    setTimeout(() => document.addEventListener('mousedown', click), 0);
    return () => document.removeEventListener('mousedown', click);
  }, [exportOpen]);

  return (
    <section className="right">
      <div className="right-toolbar">
        <div className="right-toolbar-l">
          <span className="preview-label">Preview</span>
          <span className="live-pulse"><span className="dot" /> Live</span>
        </div>
        <div className="right-actions" ref={ref}>
          <button className="icon-btn" aria-label="Share"><ShareIcon /></button>
          <button className="btn btn-primary" onClick={() => setExportOpen(v => !v)}>
            <DownloadIcon /> Export
          </button>
          {exportOpen && (
            <div className="export-menu">
              <button className="export-item">
                Download as PDF
                <span className="ext">.pdf</span>
              </button>
              <button className="export-item pro">
                <LockIcon style={{ color: 'var(--gold-2)' }} />
                Download as DOCX
                <span className="ext">PRO</span>
              </button>
              <button className="export-item">
                Plain text
                <span className="ext">.txt</span>
              </button>
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 6px' }} />
              <button className="export-item">
                Copy public link
                <span className="ext">URL</span>
              </button>
              <button className="export-item">
                Send to email
                <span className="ext">@</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="preview-scroll">
        <div className="preview-page-wrap">
          <div className="preview-page">
            <div className="preview-page-inner">
              <EditorPreview
                resume={resume}
                theme={resume.theme}
                font={resume.font}
                spacing={resume.spacing}
              />
            </div>
          </div>
        </div>
        <div className="page-num">Page 1 of 1</div>
      </div>
    </section>
  );
}
