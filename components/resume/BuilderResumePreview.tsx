'use client';

import type { BuilderResume } from '@/lib/types';

function SkeletonLines({ rows = 2, widths }: { rows?: number; widths?: string[] }) {
  const w = widths || ['92%', '76%', '84%'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="shimmer" style={{ height: 8, width: w[i % w.length], borderRadius: 2 }} />
      ))}
    </div>
  );
}

function SectionLabelRow({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div style={{
      fontFamily: 'Geist Mono, monospace',
      fontSize: 9.5, fontWeight: 600,
      letterSpacing: '0.18em', color: accent ? '#15171F' : '#9396A3',
      marginBottom: 10, textTransform: 'uppercase',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <span>{children}</span>
    </div>
  );
}

interface JobBlockProps {
  job: BuilderResume['experience'][number];
  accentColor?: string;
  highlight?: boolean;
  focused?: boolean;
}

function JobBlock({ job, accentColor = '#15171F', highlight, focused }: JobBlockProps) {
  return (
    <div
      style={{
        position: 'relative',
        padding: highlight ? '8px 10px' : 0,
        margin: highlight ? '0 -10px 14px' : '0 0 14px',
        borderRadius: highlight ? 6 : 0,
        background: highlight ? 'rgba(103, 232, 249, 0.08)' : 'transparent',
        borderLeft: highlight ? `2px solid ${accentColor}` : 'none',
        paddingLeft: highlight ? 10 : 0,
        transition: 'all .4s ease',
      }}
      className={focused ? 'fade-new' : ''}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: '#15171F', letterSpacing: '-0.01em' }}>{job.company}</div>
        <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, color: '#9396A3', whiteSpace: 'nowrap' }}>{job.dates}</div>
      </div>
      <div style={{ fontSize: 11.5, color: '#5B5F6E', marginTop: 2, marginBottom: 6 }}>{job.role}</div>
      {job.state === 'skeleton' ? (
        <SkeletonLines rows={2} />
      ) : (
        <div className="fade-new">
          {(job.bullets || []).map((b, i) => (
            <div key={i} style={{
              fontSize: 11.5, color: '#2F3340', lineHeight: 1.5, marginBottom: 4,
              paddingLeft: 12, position: 'relative',
            }}>
              <span style={{
                position: 'absolute', left: 0, top: 8,
                width: 3, height: 3, borderRadius: '50%', background: '#9396A3',
              }} />
              {b}
            </div>
          ))}
          {job.bulletsLoading && (
            <div style={{ marginTop: 4 }}>
              <SkeletonLines rows={1} widths={['70%']} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface BuilderResumePreviewProps {
  data: BuilderResume;
  accentColor?: string;
  focusJobId?: string;
}

export function BuilderResumePreview({ data, accentColor = '#15171F', focusJobId }: BuilderResumePreviewProps) {
  return (
    <div style={{
      padding: '52px 56px 48px',
      color: '#15171F',
      fontFamily: 'Geist, system-ui, sans-serif',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <div>
        <div style={{
          fontFamily: 'Bricolage Grotesque, sans-serif',
          fontWeight: 600, fontSize: 34, letterSpacing: '-0.035em', lineHeight: 1, color: '#0A0C14',
        }}>{data.name}</div>
        <div style={{ fontSize: 13, color: '#5B5F6E', marginTop: 6 }}>{data.role}</div>
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '4px 10px',
          fontSize: 10.5, color: '#6B6F7E', marginTop: 10,
          fontFamily: 'Geist Mono, monospace', letterSpacing: '0.01em',
        }}>
          <span>{data.location}</span>
          <span style={{ color: '#C5C8D2' }}>·</span>
          <span>{data.email}</span>
          <span style={{ color: '#C5C8D2' }}>·</span>
          <span>{data.phone}</span>
          {data.portfolio && (
            <>
              <span style={{ color: '#C5C8D2' }}>·</span>
              <span>{data.portfolio}</span>
            </>
          )}
        </div>
      </div>

      <div style={{ height: 1, background: '#E5E2D9', margin: '18px 0' }} />

      {/* Summary */}
      <div style={{ marginBottom: 18 }}>
        <SectionLabelRow>Summary</SectionLabelRow>
        {data.summaryState === 'skeleton' ? (
          <SkeletonLines rows={3} widths={['96%', '88%', '72%']} />
        ) : (
          <div style={{
            fontSize: 12.5, color: '#2F3340', lineHeight: 1.55, fontStyle: 'italic',
            paddingLeft: 14, borderLeft: '2px solid #E5E2D9',
          }} className="fade-new">
            {data.summary}
          </div>
        )}
      </div>

      {/* Experience */}
      <div style={{ marginBottom: 18 }}>
        <SectionLabelRow>Experience</SectionLabelRow>
        {(data.experience || []).map(job => (
          <JobBlock
            key={job.id}
            job={job}
            accentColor={accentColor}
            highlight={job.id === focusJobId}
            focused={job.id === focusJobId}
          />
        ))}
      </div>

      {/* Education */}
      <div style={{ marginBottom: 18 }}>
        <SectionLabelRow>Education</SectionLabelRow>
        {data.educationState === 'skeleton' ? (
          <SkeletonLines rows={2} widths={['80%', '60%']} />
        ) : (
          <div className="fade-new">
            {(data.education || []).map((ed, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#15171F', letterSpacing: '-0.01em' }}>{ed.school}</div>
                  <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, color: '#9396A3', whiteSpace: 'nowrap' }}>{ed.dates}</div>
                </div>
                <div style={{ fontSize: 11.5, color: '#5B5F6E', marginTop: 2 }}>{ed.degree}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skills */}
      <div style={{ marginBottom: 0 }}>
        <SectionLabelRow>Skills</SectionLabelRow>
        {data.skillsState === 'skeleton' ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {[60, 80, 50, 70, 90, 55, 65].map((w, i) => (
              <div key={i} className="shimmer" style={{ height: 18, width: w, borderRadius: 999 }} />
            ))}
          </div>
        ) : (
          <div className="fade-new">
            {(data.skills || []).map(s => (
              <span key={s} style={{
                display: 'inline-block', fontSize: 10.5, padding: '3px 9px',
                background: '#EDEAE0', color: '#3B3F4E', borderRadius: 999,
                margin: '0 4px 4px 0', fontFamily: 'Geist, sans-serif',
              }}>{s}</span>
            ))}
          </div>
        )}
      </div>

      <div style={{
        marginTop: 'auto', paddingTop: 20,
        fontFamily: 'Geist Mono, monospace',
        fontSize: 8.5, color: '#B4B7C2',
        letterSpacing: '0.16em', textTransform: 'uppercase',
        textAlign: 'right',
      }}>
        Made with Vellum
      </div>
    </div>
  );
}
