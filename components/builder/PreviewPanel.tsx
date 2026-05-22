'use client';

import { useRef, useState, useLayoutEffect } from 'react';
import { BuilderResumePreview } from '@/components/resume/BuilderResumePreview';
import type { BuilderResume, GeneratingState } from '@/lib/types';

interface PreviewPanelProps {
  resume: BuilderResume;
  generating: GeneratingState | null;
  zoom: 'fit' | '100';
  setZoom: (z: 'fit' | '100') => void;
  focusJob: string;
}

export function PreviewPanel({ resume, generating, zoom, setZoom, focusJob }: PreviewPanelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const compute = () => {
      if (zoom === '100') { setScale(1); return; }
      const w = el.clientWidth - 56;
      const h = el.clientHeight - 56;
      const s = Math.min(w / 595, h / 842, 1);
      setScale(s);
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [zoom]);

  return (
    <section className="preview">
      <div className="preview-toolbar">
        <div className="preview-toolbar-l">
          <span className="preview-label">Preview</span>
          <span className="preview-live">
            <span className="pulse" /> Live
          </span>
        </div>
        <div className="zoom-controls">
          <button className={zoom === 'fit' ? 'active' : ''} onClick={() => setZoom('fit')}>Fit</button>
          <button className={zoom === '100' ? 'active' : ''} onClick={() => setZoom('100')}>100%</button>
        </div>
      </div>

      <div className="preview-stage" ref={stageRef}>
        <div className="paper-wrap" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
          <div className="paper">
            <BuilderResumePreview data={resume} focusJobId={focusJob} />
          </div>
        </div>

        <div className={`gen-overlay ${generating ? 'show' : ''}`}>
          {generating && (
            <div className="gen-card">
              <div className="spinner" />
              {generating.label}…
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
