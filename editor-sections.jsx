// Editor section cards
const { useState: uS, useRef: uR, useEffect: uE } = React;

const EIcon = {
  Drag: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" {...p}><circle cx="6" cy="3.5" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="6" cy="12.5" r="1"/><circle cx="10" cy="3.5" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="10" cy="12.5" r="1"/></svg>,
  Chev: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Plus: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  X: (p) => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  Trash: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M3 4.5h10M6.5 4.5v-1A1 1 0 017.5 2.5h1A1 1 0 019.5 3.5v1M5 4.5l.5 8.5a1 1 0 001 1h3a1 1 0 001-1L11 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Undo: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M4 7h6.5a3 3 0 010 6H8M4 7l3-3M4 7l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Redo: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M12 7H5.5a3 3 0 000 6H8M12 7L9 4M12 7L9 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Download: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Share: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><circle cx="11.5" cy="3.5" r="1.7" stroke="currentColor" strokeWidth="1.4"/><circle cx="4" cy="8" r="1.7" stroke="currentColor" strokeWidth="1.4"/><circle cx="11.5" cy="12.5" r="1.7" stroke="currentColor" strokeWidth="1.4"/><path d="M5.5 7L10 4.5M5.5 9L10 11.5" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Lock: (p) => <svg width="12" height="12" viewBox="0 0 16 16" fill="none" {...p}><rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5 7V5a3 3 0 016 0v2" stroke="currentColor" strokeWidth="1.4"/></svg>,
  // section icons
  User: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><circle cx="8" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M3 13c.5-2.2 2.5-3.5 5-3.5s4.5 1.3 5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Doc: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M4 2.5h6L13 5.5V13a.5.5 0 01-.5.5h-9A.5.5 0 013 13V3a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.3"/><path d="M5.5 6.5h5M5.5 9h5M5.5 11.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  Brief: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><rect x="2.5" y="5" width="11" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M6 5V4a1 1 0 011-1h2a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Cap:  (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M1.5 6L8 3l6.5 3L8 9 1.5 6z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M4 8v3.5c1 .8 2.4 1.5 4 1.5s3-.7 4-1.5V8" stroke="currentColor" strokeWidth="1.3"/></svg>,
  Bolt: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><path d="M9 1.5L3 9h4l-1 5.5L13 7H9l0-5.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Award:(p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><circle cx="8" cy="6.5" r="3.5" stroke="currentColor" strokeWidth="1.3"/><path d="M5.5 9.5L4.5 14l3.5-2 3.5 2-1-4.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Cert: (p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><rect x="2.5" y="3" width="11" height="7.5" rx="1" stroke="currentColor" strokeWidth="1.3"/><circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.2"/><path d="M6.5 12l1.5 2 1.5-2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>,
  Globe:(p) => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" {...p}><circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3"/><path d="M2.5 8h11M8 2.5c1.6 1.6 2.5 3.5 2.5 5.5S9.6 13.4 8 13.5c-1.6 0-2.5-1.9-2.5-3.9S6.4 4.1 8 2.5z" stroke="currentColor" strokeWidth="1.3"/></svg>,
};

const SECTION_TYPES = {
  personal:      { label: 'Personal Info',  icon: EIcon.User,  removable: false },
  summary:       { label: 'Summary',         icon: EIcon.Doc,   removable: true },
  experience:    { label: 'Experience',      icon: EIcon.Brief, removable: true },
  education:     { label: 'Education',       icon: EIcon.Cap,   removable: true },
  skills:        { label: 'Skills',          icon: EIcon.Bolt,  removable: true },
  certifications:{ label: 'Certifications',  icon: EIcon.Cert,  removable: true },
  projects:      { label: 'Projects',        icon: EIcon.Doc,   removable: true },
  achievements:  { label: 'Achievements',    icon: EIcon.Award, removable: true },
  languages:     { label: 'Languages',       icon: EIcon.Globe, removable: true },
};

/* ---------------- Card shell ---------------- */
function SectionCard({
  section, isActive, isDragging, isDragOver,
  children, onToggle, onDelete, onDragStart, onDragOver, onDragEnd, onDrop, onClick, idRef,
}) {
  const sectionInfo = SECTION_TYPES[section.type];
  const expanded = !section.collapsed;
  return (
    <div
      ref={idRef}
      data-section-id={section.id}
      className={`card ${expanded ? 'expanded' : ''} ${isDragging ? 'dragging' : ''} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); onDragOver(); }}
      onDrop={(e) => { e.preventDefault(); onDrop(); }}
      onClick={onClick}
    >
      <div className="card-header" onClick={(e) => { if (e.target.closest('button')) return; onToggle(); }}>
        <span
          className="drag"
          draggable
          onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', section.id); onDragStart(); }}
          onDragEnd={onDragEnd}
          aria-label="Drag to reorder"
        >
          <EIcon.Drag/>
        </span>
        <span style={{ display: 'inline-flex', color: 'var(--ink-3)' }}><sectionInfo.icon/></span>
        <span className="title">{section.name || sectionInfo.label}</span>
        <span className="meta">{section.meta || ''}</span>
        <div className="card-actions">
          {sectionInfo.removable && (
            <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onDelete(); }} aria-label="Delete section">
              <EIcon.Trash/>
            </button>
          )}
          <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onToggle(); }} aria-label={expanded ? 'Collapse' : 'Expand'}
                  style={{ transform: expanded ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform .15s' }}>
            <EIcon.Chev/>
          </button>
        </div>
      </div>
      {expanded && <div className="card-body">{children}</div>}
    </div>
  );
}

/* ---------------- Personal ---------------- */
function PersonalEditor({ data, update }) {
  return (
    <>
      <div className="field-row">
        <Field label="Full name"   value={data.name}     onChange={(v) => update('name', v)} className="title-field"/>
        <Field label="Role"        value={data.role}     onChange={(v) => update('role', v)}/>
      </div>
      <div className="field-row three">
        <Field label="Location"    value={data.location} onChange={(v) => update('location', v)}/>
        <Field label="Email"       value={data.email}    onChange={(v) => update('email', v)} type="email"/>
        <Field label="Phone"       value={data.phone}    onChange={(v) => update('phone', v)}/>
      </div>
      <div className="field-row">
        <Field label="Portfolio / website" value={data.portfolio || ''} onChange={(v) => update('portfolio', v)} placeholder="elizamen.design"/>
        <Field label="LinkedIn"            value={data.linkedin || ''}  onChange={(v) => update('linkedin', v)}  placeholder="linkedin.com/in/eliza"/>
      </div>
    </>
  );
}

function Field({ label, value, onChange, type = 'text', placeholder, multiline, className }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {multiline
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={4}/>
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={className}/>
      }
    </label>
  );
}

/* ---------------- Summary ---------------- */
function SummaryEditor({ value, onChange }) {
  return (
    <Field
      label="Professional summary"
      value={value || ''}
      onChange={onChange}
      multiline
      placeholder="A short 2–3 sentence positioning statement…"
    />
  );
}

/* ---------------- Experience ---------------- */
function ExperienceEditor({ entries, update, add, remove, reorder }) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(job, i) => (
          <>
            <div className="field-row">
              <Field label="Company" value={job.company} onChange={(v) => update(i, 'company', v)} className="title-field"/>
              <Field label="Role"    value={job.role}    onChange={(v) => update(i, 'role', v)}/>
            </div>
            <div className="field-row three">
              <Field label="Location" value={job.location || ''} onChange={(v) => update(i, 'location', v)}/>
              <Field label="Start"    value={job.start || ''}    onChange={(v) => update(i, 'start', v)} placeholder="2020"/>
              <Field label="End"      value={job.end || ''}      onChange={(v) => update(i, 'end', v)} placeholder="2023 or Present"/>
            </div>
            <BulletsEditor
              bullets={job.bullets || []}
              onChange={(bullets) => update(i, 'bullets', bullets)}
            />
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}>
        <EIcon.Plus/> Add another experience
      </button>
    </>
  );
}

function BulletsEditor({ bullets, onChange }) {
  const set = (idx, val) => onChange(bullets.map((b, i) => i === idx ? val : b));
  const remove = (idx) => onChange(bullets.filter((_, i) => i !== idx));
  const add = () => onChange([...bullets, '']);
  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Bullet points</div>
      <div className="bullets-list">
        {bullets.map((b, i) => (
          <div className="bullet-row" key={i}>
            <span className="dot"/>
            <input
              value={b}
              onChange={(e) => set(i, e.target.value)}
              placeholder="Designed and shipped…"
              onKeyDown={(e) => {
                if (e.key === 'Enter') { e.preventDefault(); add(); }
                if (e.key === 'Backspace' && !b && bullets.length > 1) { e.preventDefault(); remove(i); }
              }}
            />
            <button className="remove" onClick={() => remove(i)} aria-label="Remove bullet"><EIcon.X/></button>
          </div>
        ))}
      </div>
      <button className="add-mini" onClick={add} style={{ marginTop: 8 }}>
        <EIcon.Plus/> Add bullet
      </button>
    </div>
  );
}

/* ---------------- Education ---------------- */
function EducationEditor({ entries, update, add, remove, reorder }) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(ed, i) => (
          <>
            <div className="field-row">
              <Field label="School" value={ed.school} onChange={(v) => update(i, 'school', v)} className="title-field"/>
              <Field label="Degree" value={ed.degree} onChange={(v) => update(i, 'degree', v)}/>
            </div>
            <div className="field-row">
              <Field label="Field of study" value={ed.field || ''} onChange={(v) => update(i, 'field', v)}/>
              <Field label="Dates" value={ed.dates || ''} onChange={(v) => update(i, 'dates', v)} placeholder="2014 — 2018"/>
            </div>
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}>
        <EIcon.Plus/> Add another education
      </button>
    </>
  );
}

/* ---------------- Skills ---------------- */
function SkillsEditor({ skills, onChange }) {
  const [draft, setDraft] = uS('');
  const add = () => {
    const v = draft.trim();
    if (!v) return;
    if (skills.includes(v)) { setDraft(''); return; }
    onChange([...skills, v]);
    setDraft('');
  };
  const remove = (s) => onChange(skills.filter(x => x !== s));
  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Skills</div>
      <div className="chips-edit">
        {skills.map(s => (
          <span key={s} className="chip-edit">
            {s}
            <button className="remove" onClick={() => remove(s)} aria-label={`Remove ${s}`}><EIcon.X/></button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
            if (e.key === 'Backspace' && !draft && skills.length) { remove(skills[skills.length - 1]); }
          }}
          onBlur={add}
          placeholder={skills.length ? 'Add a skill…' : 'Type a skill and press Enter'}
        />
      </div>
    </div>
  );
}

/* ---------------- Certifications ---------------- */
function CertificationsEditor({ entries, update, add, remove, reorder }) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(c, i) => (
          <div className="field-row three">
            <Field label="Name"   value={c.name}   onChange={(v) => update(i, 'name', v)} className="title-field"/>
            <Field label="Issuer" value={c.issuer || ''} onChange={(v) => update(i, 'issuer', v)}/>
            <Field label="Year"   value={c.year || ''}   onChange={(v) => update(i, 'year', v)} placeholder="2024"/>
          </div>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}><EIcon.Plus/> Add certification</button>
    </>
  );
}

/* ---------------- Projects ---------------- */
function ProjectsEditor({ entries, update, add, remove, reorder }) {
  return (
    <>
      <EntryList
        entries={entries}
        reorder={reorder}
        renderEntry={(p, i) => (
          <>
            <div className="field-row">
              <Field label="Project name" value={p.name} onChange={(v) => update(i, 'name', v)} className="title-field"/>
              <Field label="Year"         value={p.year || ''} onChange={(v) => update(i, 'year', v)} placeholder="2024"/>
            </div>
            <Field label="Description" value={p.description || ''} onChange={(v) => update(i, 'description', v)} multiline placeholder="A short description of what it does and your role…"/>
          </>
        )}
        onRemove={remove}
      />
      <button className="add-entry" onClick={add}><EIcon.Plus/> Add project</button>
    </>
  );
}

/* ---------------- Achievements ---------------- */
function AchievementsEditor({ items, onChange }) {
  const set = (idx, val) => onChange(items.map((b, i) => i === idx ? val : b));
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));
  const add = () => onChange([...items, '']);
  return (
    <div>
      <div className="field-label" style={{ marginBottom: 4 }}>Achievements & awards</div>
      <div className="bullets-list">
        {items.map((b, i) => (
          <div className="bullet-row" key={i}>
            <span className="dot"/>
            <input
              value={b}
              onChange={(e) => set(i, e.target.value)}
              placeholder="Webby Award, 2024"
              onKeyDown={(e) => {
                if (e.key === 'Enter') { e.preventDefault(); add(); }
                if (e.key === 'Backspace' && !b && items.length > 1) { e.preventDefault(); remove(i); }
              }}
            />
            <button className="remove" onClick={() => remove(i)}><EIcon.X/></button>
          </div>
        ))}
      </div>
      <button className="add-mini" onClick={add} style={{ marginTop: 8 }}>
        <EIcon.Plus/> Add achievement
      </button>
    </div>
  );
}

/* ---------------- Languages ---------------- */
function LanguagesEditor({ entries, update, add, remove }) {
  return (
    <>
      {entries.map((l, i) => (
        <div key={l.id} className="field-row">
          <Field label="Language" value={l.name} onChange={(v) => update(i, 'name', v)} className="title-field"/>
          <Field label="Level"    value={l.level} onChange={(v) => update(i, 'level', v)} placeholder="Native, Fluent, Conversational"/>
        </div>
      ))}
      <button className="add-entry" onClick={add}><EIcon.Plus/> Add language</button>
    </>
  );
}

/* ---------------- Entry list with drag reorder ---------------- */
function EntryList({ entries, reorder, renderEntry, onRemove }) {
  const [dragIdx, setDragIdx] = uS(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {entries.map((entry, i) => (
        <div
          key={entry.id}
          className={`entry ${dragIdx === i ? 'dragging' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragIdx === null || dragIdx === i) return;
            reorder(dragIdx, i);
            setDragIdx(i);
          }}
        >
          <div className="entry-header">
            <span
              className="drag"
              draggable
              onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); setDragIdx(i); }}
              onDragEnd={() => setDragIdx(null)}
            >
              <EIcon.Drag/>
            </span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
              #{(i + 1).toString().padStart(2, '0')}
            </span>
            <button className="delete" onClick={() => onRemove(i)} aria-label="Delete entry">
              <EIcon.X/>
            </button>
          </div>
          {renderEntry(entry, i)}
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  EIcon, SECTION_TYPES, SectionCard,
  PersonalEditor, SummaryEditor, ExperienceEditor, EducationEditor,
  SkillsEditor, CertificationsEditor, ProjectsEditor, AchievementsEditor, LanguagesEditor,
});
