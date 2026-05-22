import type { StepIlloVariant } from '@/lib/types';
import { SparkleIcon, ArrowIcon } from '@/components/shared/Icons';

interface StepIllustrationProps {
  variant: StepIlloVariant;
}

export function StepIllustration({ variant }: StepIllustrationProps) {
  if (variant === 'template') {
    return (
      <div style={{ marginTop: 'auto', position: 'relative', height: 120, display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            flex: 1, aspectRatio: '3/4',
            background: i === 2
              ? 'linear-gradient(180deg, rgba(103,232,249,0.18), rgba(167,139,250,0.12))'
              : 'rgba(255,255,255,0.04)',
            border: `1px solid ${i === 2 ? 'rgba(103,232,249,0.4)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: 8,
            padding: 8,
            transform: i === 2 ? 'translateY(-8px)' : 'none',
            display: 'flex', flexDirection: 'column', gap: 3,
            boxShadow: i === 2 ? '0 12px 30px -8px rgba(103,232,249,0.35)' : 'none',
          }}>
            <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.20)', width: '60%' }} />
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '90%' }} />
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '70%' }} />
            <div style={{ height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.10)', width: '80%' }} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'chat') {
    return (
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{
          alignSelf: 'flex-end', maxWidth: '78%',
          padding: '8px 12px', borderRadius: '14px 14px 4px 14px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
          fontSize: 12, color: '#A4ABBC',
        }}>
          Make my Stripe bullet sound more impactful
        </div>
        <div style={{
          alignSelf: 'flex-start', maxWidth: '85%',
          padding: '8px 12px', borderRadius: '14px 14px 14px 4px',
          background: 'linear-gradient(135deg, rgba(103,232,249,0.15), rgba(167,139,250,0.08))',
          border: '1px solid rgba(103,232,249,0.25)',
          fontSize: 12, color: '#EEF0F7',
          display: 'flex', alignItems: 'flex-start', gap: 8,
        }}>
          <SparkleIcon width={12} height={12} style={{ color: '#67E8F9', flexShrink: 0, marginTop: 2 }} />
          <span>Drafted 3 variants. The strongest cites payment volume + team size.</span>
        </div>
      </div>
    );
  }

  // export
  return (
    <div style={{ marginTop: 'auto', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, height: 120 }}>
      <div style={{
        width: 70, aspectRatio: '3/4',
        background: '#FBFAF6', borderRadius: 6,
        padding: 6, display: 'flex', flexDirection: 'column', gap: 2,
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.6)',
        transform: 'rotate(-4deg)',
      }}>
        <div style={{ height: 4, background: '#1a1d27', width: '60%', borderRadius: 1 }} />
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '90%' }} />
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '80%' }} />
        <div style={{ height: 1.5, background: 'rgba(0,0,0,0.2)', width: '85%' }} />
        <div style={{ marginTop: 'auto', fontSize: 6, color: '#7a7e8d', fontFamily: 'Geist Mono, monospace' }}>.PDF</div>
      </div>
      <ArrowIcon width={20} height={20} style={{ color: '#67E8F9' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {['Resume.pdf', 'Resume.docx', 'cover-letter.pdf'].map(f => (
          <div key={f} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: 'Geist Mono, monospace', fontSize: 10,
            padding: '4px 8px', borderRadius: 5,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#EEF0F7',
          }}>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#67E8F9' }} />
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}
