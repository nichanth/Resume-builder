// Editor — main app with three-panel layout
const { useState, useRef, useEffect, useMemo, useCallback } = React;

let _uidCounter = 100;
const uid = () => `e${++_uidCounter}`;

/* ---------------- Initial data ---------------- */
const INITIAL = {
  title: 'Eliza Mendoza — Senior Product Designer',
  theme: 'classic-black',
  font: 'modern',
  spacing: 'normal',
  sections: [
    { id: 'sec-personal',   type: 'personal',   name: 'Personal Info',   collapsed: false },
    { id: 'sec-summary',    type: 'summary',    name: 'Summary',         collapsed: false },
    { id: 'sec-experience', type: 'experience', name: 'Experience',      collapsed: false },
    { id: 'sec-education',  type: 'education',  name: 'Education',       collapsed: true  },
    { id: 'sec-skills',     type: 'skills',     name: 'Skills',          collapsed: true  },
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
  summary: 'Senior product designer with 7+ years across fintech and developer tools. Currently building design systems at Linear; previously shipped Stripe Checkout. Equally comfortable in Figma and in code.',
  experience: [
    {
      id: 'job-linear', company: 'Linear', role: 'Senior Product Designer',
      location: 'Remote', start: '2023', end: 'Present',
      bullets: [
        'Designed and shipped a design system used by 40+ engineers, cutting design-to-engineering handoff time by ~50% across product squads.',
        'Led redesign of the global navigation, improving task-switch time by 31% in user testing.',
      ],
    },
    {
      id: 'job-stripe', company: 'Stripe', role: 'Product Designer, Payments',
      location: 'San Francisco, CA', start: '2020', end: '2023',
      bullets: [
        'Led the redesign of Stripe Checkout across web and mobile — contributed to an 18% lift in conversion and a 220ms reduction in time-to-payment.',
        'Owned design for the Subscriptions tab end-to-end through a major API change.',
      ],
    },
    {
      id: 'job-figma', company: 'Figma', role: 'Design Engineer',
      location: 'New York, NY', start: '2018', end: '2020',
      bullets: [
        'Built FigJam stickies prototype that shipped to GA the next quarter.',
      ],
    },
  ],
  education: [
    { id: uid(), school: 'Rhode Island School of Design', degree: 'BFA, Graphic Design', field: '', dates: '2014 — 2018' },
  ],
  skills: ['Figma', 'Design Systems', 'Prototyping', 'Motion', 'SwiftUI', 'React', 'Design Strategy', 'A/B Testing'],
  certifications: [],
  projects: [],
  achievements: [],
  languages: [],
};

/* ---------------- History ---------------- */
function useHistory(initial) {
  const [state, setState] = useState({ past: [], present: initial, future: [] });
  const set = useCallback((updater) => {
    setState(h => {
      const next = typeof updater === 'function' ? updater(h.present) : updater;
      if (next === h.present) return h;
      return { past: [...h.past, h.present].slice(-80), present: next, future: [] };
    });
  }, []);
  const undo = useCallback(() => setState(h => {
    if (!h.past.length) return h;
    return { past: h.past.slice(0, -1), present: h.past[h.past.length - 1], future: [h.present, ...h.future] };
  }), []);
  const redo = useCallback(() => setState(h => {
    if (!h.future.length) return h;
    return { past: [...h.past, h.present], present: h.future[0], future: h.future.slice(1) };
  }), []);
  return [state.present, set, undo, redo, state.past.length > 0, state.future.length > 0];
}

/* ---------------- Main App ---------------- */
function App() {
  const [resume, setResume, undo, redo, canUndo, canRedo] = useHistory(INITIAL);
  const [activeId, setActiveId] = useState('sec-personal');
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);

  // autosave indicator
  const [lastEditAt, setLastEditAt] = useState(Date.now());
  const [savedTick, setSavedTick] = useState(0);
  const [saving, setSaving] = useState(false);
  const savingTimer = useRef(null);
  useEffect(() => {
    setSaving(true);
    if (savingTimer.current) clearTimeout(savingTimer.current);
    savingTimer.current = setTimeout(() => {
      setSaving(false);
      setLastEditAt(Date.now());
    }, 700);
  }, [resume]);
  useEffect(() => {
    const t = setInterval(() => setSavedTick(s => s + 1), 5000);
    return () => clearInterval(t);
  }, []);
  const savedAgo = useMemo(() => {
    const secs = Math.floor((Date.now() - lastEditAt) / 1000);
    if (saving) return 'Saving…';
    if (secs < 5) return 'Saved just now';
    if (secs < 60) return `Saved ${secs}s ago`;
    if (secs < 3600) return `Saved ${Math.floor(secs / 60)}m ago`;
    return `Saved ${Math.floor(secs / 3600)}h ago`;
  }, [savedTick, saving, lastEditAt]);

  /* ----- mutation helpers ----- */
  const setField = (path, value) => setResume(r => deepSet(r, path, value));
  const setTitle = (t) => setResume(r => ({ ...r, title: t }));
  const toggleSection = (id) => setResume(r => ({
    ...r,
    sections: r.sections.map(s => s.id === id ? { ...s, collapsed: !s.collapsed } : s),
  }));
  const deleteSection = (id) => setResume(r => ({
    ...r,
    sections: r.sections.filter(s => s.id !== id),
  }));
  const addSection = (type) => setResume(r => {
    const info = SECTION_TYPES[type];
    return { ...r, sections: [...r.sections, { id: `sec-${type}-${uid()}`, type, name: info.label, collapsed: false }] };
  });

  // drag reorder
  const sectionDragStart = (id) => { setDragId(id); };
  const sectionDragOver = (overId) => {
    if (!dragId || dragId === overId) return;
    setResume(r => {
      const arr = r.sections.slice();
      const from = arr.findIndex(s => s.id === dragId);
      const to = arr.findIndex(s => s.id === overId);
      if (from < 0 || to < 0 || from === to) return r;
      // Don't move personal
      if (arr[from].type === 'personal' || arr[to].type === 'personal') return r;
      const [m] = arr.splice(from, 1);
      arr.splice(to, 0, m);
      return { ...r, sections: arr };
    });
    setOverId(overId);
  };
  const sectionDragEnd = () => { setDragId(null); setOverId(null); };

  /* ----- entry helpers ----- */
  const updateEntry = (key, i, field, value) => setResume(r => ({
    ...r,
    [key]: r[key].map((e, idx) => idx === i ? { ...e, [field]: value } : e),
  }));
  const addEntry = (key, template) => setResume(r => ({
    ...r,
    [key]: [...r[key], { id: uid(), ...template }],
  }));
  const removeEntry = (key, i) => setResume(r => ({
    ...r,
    [key]: r[key].filter((_, idx) => idx !== i),
  }));
  const reorderEntry = (key, from, to) => setResume(r => {
    const arr = r[key].slice();
    const [m] = arr.splice(from, 1);
    arr.splice(to, 0, m);
    return { ...r, [key]: arr };
  });

  /* ----- scroll to section ----- */
  const sectionRefs = useRef({});
  const onNavClick = (id) => {
    setActiveId(id);
    const node = sectionRefs.current[id];
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ----- keyboard shortcuts ----- */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      else if ((e.metaKey || e.ctrlKey) && ((e.key === 'z' && e.shiftKey) || e.key === 'y')) { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  return (
    <>
      <Topbar
        title={resume.title}
        setTitle={setTitle}
        savedAgo={savedAgo}
        saving={saving}
        undo={undo} redo={redo}
        canUndo={canUndo} canRedo={canRedo}
      />
      <div className="shell">
        <LeftSidebar
          sections={resume.sections}
          activeId={activeId}
          dragId={dragId}
          theme={resume.theme}
          font={resume.font}
          spacing={resume.spacing}
          onNavClick={onNavClick}
          onDelete={deleteSection}
          onAdd={addSection}
          onDragStart={sectionDragStart}
          onDragOver={sectionDragOver}
          onDragEnd={sectionDragEnd}
          setStyle={(k, v) => setResume(r => ({ ...r, [k]: v }))}
        />
        <Center
          resume={resume}
          sectionRefs={sectionRefs}
          dragId={dragId} overId={overId}
          onDragStart={sectionDragStart}
          onDragOver={sectionDragOver}
          onDragEnd={sectionDragEnd}
          onToggle={toggleSection}
          onDelete={deleteSection}
          setField={setField}
          setResume={setResume}
          updateEntry={updateEntry}
          addEntry={addEntry}
          removeEntry={removeEntry}
          reorderEntry={reorderEntry}
          activeId={activeId}
          setActiveId={setActiveId}
        />
        <RightPanel resume={resume}/>
      </div>
    </>
  );
}

/* ---------------- Topbar ---------------- */
function Topbar({ title, setTitle, savedAgo, saving, undo, redo, canUndo, canRedo }) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <a href="Templates.html" className="brand"><span className="brand-mark"/></a>
        <a href="Templates.html" className="btn btn-ghost" style={{ height: 28, padding: '0 8px', fontSize: 12.5 }}>
          ← All templates
        </a>
      </div>
      <div className="topbar-center">
        <input
          className="title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          spellCheck={false}
        />
        <div className={`autosave ${saving ? 'saving' : ''}`}>
          <span className="dot"/>
          {savedAgo}
        </div>
      </div>
      <div className="topbar-right">
        <div className="topbar-actions">
          <button className="icon-btn" onClick={undo} disabled={!canUndo} aria-label="Undo (⌘Z)"><EIcon.Undo/></button>
          <button className="icon-btn" onClick={redo} disabled={!canRedo} aria-label="Redo (⌘⇧Z)"><EIcon.Redo/></button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Left sidebar ---------------- */
function LeftSidebar({ sections, activeId, dragId, theme, font, spacing, onNavClick, onDelete, onAdd, onDragStart, onDragOver, onDragEnd, setStyle }) {
  const [addMenu, setAddMenu] = useState(false);
  const usedTypes = new Set(sections.map(s => s.type));
  const closableRef = useRef(null);
  useEffect(() => {
    if (!addMenu) return;
    const click = (e) => {
      if (closableRef.current && !closableRef.current.contains(e.target)) setAddMenu(false);
    };
    setTimeout(() => document.addEventListener('mousedown', click), 0);
    return () => document.removeEventListener('mousedown', click);
  }, [addMenu]);

  return (
    <aside className="left">
      <div className="left-section">
        <div className="left-label">Sections</div>
        <div className="section-list">
          {sections.map((sec) => {
            const info = SECTION_TYPES[sec.type];
            const Icon = info.icon;
            return (
              <div
                key={sec.id}
                className={`section-row ${activeId === sec.id ? 'active' : ''} ${dragId === sec.id ? 'dragging' : ''}`}
                onClick={() => onNavClick(sec.id)}
                onDragOver={(e) => { e.preventDefault(); onDragOver(sec.id); }}
                onDrop={(e) => { e.preventDefault(); }}
              >
                <span
                  className="drag"
                  draggable
                  onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', sec.id); onDragStart(sec.id); }}
                  onDragEnd={onDragEnd}
                  onClick={(e) => e.stopPropagation()}
                >
                  <EIcon.Drag/>
                </span>
                <span className="icon"><Icon/></span>
                <span className="label">{sec.name}</span>
                {sec.collapsed && <span className="badge">hidden</span>}
              </div>
            );
          })}
        </div>
        <div className="add-section-wrap" ref={closableRef}>
          <button className="add-section" onClick={() => setAddMenu(v => !v)}>
            <EIcon.Plus/> Add section
          </button>
          {addMenu && (
            <div className="add-section-menu">
              {Object.entries(SECTION_TYPES).filter(([k, v]) => v.removable && !usedTypes.has(k)).map(([k, v]) => {
                const Icon = v.icon;
                return (
                  <button key={k} onClick={() => { onAdd(k); setAddMenu(false); }}>
                    <Icon/> {v.label}
                  </button>
                );
              })}
              {Object.entries(SECTION_TYPES).filter(([k, v]) => v.removable && !usedTypes.has(k)).length === 0 && (
                <div className="empty">All sections added.</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="left-section">
        <div className="left-label">Theme</div>
        <div className="theme-grid">
          {Object.entries(THEMES).map(([k, t]) => (
            <button
              key={k}
              className={`theme-swatch ${theme === k ? 'active' : ''}`}
              onClick={() => setStyle('theme', k)}
              title={t.label}
              aria-label={t.label}
            >
              <span className="theme-swatch-strip" style={{ background: t.accent }}/>
              <span style={{ position: 'absolute', top: '40%', bottom: 0, left: 0, right: 0, background: t.paper }}/>
              <span className="theme-swatch-line shorter"/>
              <span className="theme-swatch-line"/>
            </button>
          ))}
        </div>
      </div>

      <div className="left-section">
        <div className="left-label">Font</div>
        <div className="style-row">
          <select className="styled" value={font} onChange={(e) => setStyle('font', e.target.value)}>
            {Object.entries(FONTS).map(([k, f]) => (
              <option key={k} value={k}>{f.label}</option>
            ))}
          </select>
        </div>
        <div className="style-row" style={{ marginBottom: 0 }}>
          <div className="style-row-label">Spacing</div>
          <div className="spacing-toggle">
            {['compact', 'normal', 'spacious'].map(s => (
              <button
                key={s}
                className={spacing === s ? 'active' : ''}
                onClick={() => setStyle('spacing', s)}
              >{s[0].toUpperCase() + s.slice(1)}</button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ---------------- Center editor ---------------- */
function Center({
  resume, sectionRefs, dragId, overId,
  onDragStart, onDragOver, onDragEnd, onToggle, onDelete,
  setField, setResume,
  updateEntry, addEntry, removeEntry, reorderEntry,
  activeId, setActiveId,
}) {
  return (
    <section className="center">
      <div className="center-inner">
        {resume.sections.map(sec => {
          const setRef = (el) => { sectionRefs.current[sec.id] = el; };
          return (
            <SectionCard
              key={sec.id}
              section={sec}
              idRef={setRef}
              isDragging={dragId === sec.id}
              isDragOver={overId === sec.id && dragId !== sec.id}
              onToggle={() => onToggle(sec.id)}
              onDelete={() => onDelete(sec.id)}
              onDragStart={() => onDragStart(sec.id)}
              onDragOver={() => onDragOver(sec.id)}
              onDragEnd={onDragEnd}
              onDrop={() => {}}
              onClick={() => setActiveId(sec.id)}
            >
              <SectionBody
                section={sec}
                resume={resume}
                setField={setField}
                setResume={setResume}
                updateEntry={updateEntry}
                addEntry={addEntry}
                removeEntry={removeEntry}
                reorderEntry={reorderEntry}
              />
            </SectionCard>
          );
        })}
      </div>
    </section>
  );
}

function SectionBody({ section, resume, setField, setResume, updateEntry, addEntry, removeEntry, reorderEntry }) {
  switch (section.type) {
    case 'personal': return (
      <PersonalEditor data={resume.personal} update={(k, v) => setField(['personal', k], v)}/>
    );
    case 'summary': return (
      <SummaryEditor value={resume.summary} onChange={(v) => setField(['summary'], v)}/>
    );
    case 'experience': return (
      <ExperienceEditor
        entries={resume.experience}
        update={(i, field, value) => updateEntry('experience', i, field, value)}
        add={() => addEntry('experience', { company: '', role: '', location: '', start: '', end: '', bullets: [''] })}
        remove={(i) => removeEntry('experience', i)}
        reorder={(from, to) => reorderEntry('experience', from, to)}
      />
    );
    case 'education': return (
      <EducationEditor
        entries={resume.education}
        update={(i, field, value) => updateEntry('education', i, field, value)}
        add={() => addEntry('education', { school: '', degree: '', field: '', dates: '' })}
        remove={(i) => removeEntry('education', i)}
        reorder={(from, to) => reorderEntry('education', from, to)}
      />
    );
    case 'skills': return (
      <SkillsEditor skills={resume.skills} onChange={(v) => setField(['skills'], v)}/>
    );
    case 'certifications': return (
      <CertificationsEditor
        entries={resume.certifications}
        update={(i, field, value) => updateEntry('certifications', i, field, value)}
        add={() => addEntry('certifications', { name: '', issuer: '', year: '' })}
        remove={(i) => removeEntry('certifications', i)}
        reorder={(from, to) => reorderEntry('certifications', from, to)}
      />
    );
    case 'projects': return (
      <ProjectsEditor
        entries={resume.projects}
        update={(i, field, value) => updateEntry('projects', i, field, value)}
        add={() => addEntry('projects', { name: '', year: '', description: '' })}
        remove={(i) => removeEntry('projects', i)}
        reorder={(from, to) => reorderEntry('projects', from, to)}
      />
    );
    case 'achievements': return (
      <AchievementsEditor items={resume.achievements} onChange={(v) => setField(['achievements'], v)}/>
    );
    case 'languages': return (
      <LanguagesEditor
        entries={resume.languages}
        update={(i, field, value) => updateEntry('languages', i, field, value)}
        add={() => addEntry('languages', { name: '', level: '' })}
        remove={(i) => removeEntry('languages', i)}
      />
    );
    default: return null;
  }
}

/* ---------------- Right preview ---------------- */
function RightPanel({ resume }) {
  const [exportOpen, setExportOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!exportOpen) return;
    const click = (e) => { if (ref.current && !ref.current.contains(e.target)) setExportOpen(false); };
    setTimeout(() => document.addEventListener('mousedown', click), 0);
    return () => document.removeEventListener('mousedown', click);
  }, [exportOpen]);

  return (
    <section className="right">
      <div className="right-toolbar">
        <div className="right-toolbar-l">
          <span className="preview-label">Preview</span>
          <span className="live-pulse"><span className="dot"/> Live</span>
        </div>
        <div className="right-actions" ref={ref}>
          <button className="icon-btn" aria-label="Share"><EIcon.Share/></button>
          <button className="btn btn-primary" onClick={() => setExportOpen(v => !v)}>
            <EIcon.Download/> Export
          </button>
          {exportOpen && (
            <div className="export-menu">
              <button className="export-item">
                Download as PDF
                <span className="ext">.pdf</span>
              </button>
              <button className="export-item pro">
                <EIcon.Lock style={{ color: 'var(--gold-2)' }}/>
                Download as DOCX
                <span className="ext">PRO</span>
              </button>
              <button className="export-item">
                Plain text
                <span className="ext">.txt</span>
              </button>
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 6px' }}/>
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

/* ---------------- helpers ---------------- */
function deepSet(obj, path, value) {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const next = obj[head];
  if (Array.isArray(obj)) {
    const arr = obj.slice();
    arr[head] = deepSet(next, rest, value);
    return arr;
  }
  return { ...obj, [head]: deepSet(next ?? {}, rest, value) };
}

/* ---------------- Mount ---------------- */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
