// Live resume preview — A4 sized (595x842), populates progressively
const ResumeStyles = {
  page: {
    padding: '52px 56px 48px',
    color: '#15171F',
    fontFamily: 'Geist, system-ui, sans-serif',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  name: {
    fontFamily: 'Bricolage Grotesque, sans-serif',
    fontWeight: 600,
    fontSize: 34,
    letterSpacing: '-0.035em',
    lineHeight: 1,
    color: '#0A0C14',
  },
  role: {
    fontSize: 13,
    color: '#5B5F6E',
    marginTop: 6,
  },
  contact: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px 10px',
    fontSize: 10.5,
    color: '#6B6F7E',
    marginTop: 10,
    fontFamily: 'Geist Mono, monospace',
    letterSpacing: '0.01em',
  },
  rule: { height: 1, background: '#E5E2D9', margin: '18px 0 18px' },
  sectionLabel: {
    fontFamily: 'Geist Mono, monospace',
    fontSize: 9.5,
    fontWeight: 600,
    letterSpacing: '0.18em',
    color: '#9396A3',
    marginBottom: 10,
    textTransform: 'uppercase',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobBlock: { marginBottom: 14 },
  jobHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 10,
  },
  jobCompany: {
    fontSize: 13.5,
    fontWeight: 600,
    color: '#15171F',
    letterSpacing: '-0.01em',
  },
  jobDates: {
    fontFamily: 'Geist Mono, monospace',
    fontSize: 10,
    color: '#9396A3',
    whiteSpace: 'nowrap',
  },
  jobRole: {
    fontSize: 11.5,
    color: '#5B5F6E',
    marginTop: 2,
    marginBottom: 6,
  },
  bullet: {
    fontSize: 11.5,
    color: '#2F3340',
    lineHeight: 1.5,
    marginBottom: 4,
    paddingLeft: 12,
    position: 'relative',
  },
  bulletDot: {
    position: 'absolute',
    left: 0,
    top: 8,
    width: 3,
    height: 3,
    borderRadius: '50%',
    background: '#9396A3',
  },
  summaryText: {
    fontSize: 12.5,
    color: '#2F3340',
    lineHeight: 1.55,
    fontStyle: 'italic',
    paddingLeft: 14,
    borderLeft: '2px solid #E5E2D9',
  },
  skillChip: {
    display: 'inline-block',
    fontSize: 10.5,
    padding: '3px 9px',
    background: '#EDEAE0',
    color: '#3B3F4E',
    borderRadius: 999,
    margin: '0 4px 4px 0',
    fontFamily: 'Geist',
  },
};

function SkeletonLines({ rows = 2, widths }) {
  const w = widths || ['92%', '76%', '84%'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="shimmer" style={{
          height: 8,
          width: w[i % w.length],
          borderRadius: 2,
        }}/>
      ))}
    </div>
  );
}

function SectionLabel({ children, accent, right }) {
  return (
    <div style={{
      ...ResumeStyles.sectionLabel,
      color: accent ? '#15171F' : ResumeStyles.sectionLabel.color,
    }}>
      <span>{children}</span>
      {right}
    </div>
  );
}

function JobBlock({ job, accentColor, highlight, focused }) {
  return (
    <div
      style={{
        ...ResumeStyles.jobBlock,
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
      <div style={ResumeStyles.jobHeader}>
        <div style={ResumeStyles.jobCompany}>{job.company}</div>
        <div style={ResumeStyles.jobDates}>{job.dates}</div>
      </div>
      <div style={ResumeStyles.jobRole}>{job.role}</div>
      {job.state === 'skeleton' ? (
        <SkeletonLines rows={2}/>
      ) : (
        <div className="fade-new">
          {(job.bullets || []).map((b, i) => (
            <div key={i} style={ResumeStyles.bullet}>
              <span style={ResumeStyles.bulletDot}/>
              {b}
            </div>
          ))}
          {job.bulletsLoading && (
            <div style={{ marginTop: 4 }}>
              <SkeletonLines rows={1} widths={['70%']}/>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ResumePreview({ data, accentColor = '#15171F', focusJobId }) {
  return (
    <div style={ResumeStyles.page}>
      {/* Header */}
      <div>
        <div style={ResumeStyles.name}>{data.name}</div>
        <div style={ResumeStyles.role}>{data.role}</div>
        <div style={ResumeStyles.contact}>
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

      <div style={ResumeStyles.rule}/>

      {/* Summary */}
      <div style={{ marginBottom: 18 }}>
        <SectionLabel>Summary</SectionLabel>
        {data.summaryState === 'skeleton' ? (
          <SkeletonLines rows={3} widths={['96%', '88%', '72%']}/>
        ) : (
          <div style={ResumeStyles.summaryText} className="fade-new">
            {data.summary}
          </div>
        )}
      </div>

      {/* Experience */}
      <div style={{ marginBottom: 18 }}>
        <SectionLabel>Experience</SectionLabel>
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
        <SectionLabel>Education</SectionLabel>
        {data.educationState === 'skeleton' ? (
          <SkeletonLines rows={2} widths={['80%', '60%']}/>
        ) : (
          <div className="fade-new">
            {(data.education || []).map((ed, i) => (
              <div key={i} style={{ marginBottom: 8 }}>
                <div style={ResumeStyles.jobHeader}>
                  <div style={ResumeStyles.jobCompany}>{ed.school}</div>
                  <div style={ResumeStyles.jobDates}>{ed.dates}</div>
                </div>
                <div style={ResumeStyles.jobRole}>{ed.degree}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skills */}
      <div style={{ marginBottom: 0 }}>
        <SectionLabel>Skills</SectionLabel>
        {data.skillsState === 'skeleton' ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {[60, 80, 50, 70, 90, 55, 65].map((w, i) => (
              <div key={i} className="shimmer" style={{
                height: 18,
                width: w,
                borderRadius: 999,
              }}/>
            ))}
          </div>
        ) : (
          <div className="fade-new">
            {(data.skills || []).map(s => (
              <span key={s} style={ResumeStyles.skillChip}>{s}</span>
            ))}
          </div>
        )}
      </div>

      {/* footer mark */}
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

Object.assign(window, { ResumePreview });
