// Gallery main app
const { useState, useMemo, useEffect } = React;

/* ---------------- Template catalog ---------------- */
const COLORS = [
  { key: 'black',   value: '#15171F', label: 'Black' },
  { key: 'navy',    value: '#1E3A8A', label: 'Navy' },
  { key: 'forest',  value: '#14532D', label: 'Forest' },
  { key: 'burgundy',value: '#7C2D2D', label: 'Burgundy' },
  { key: 'terra',   value: '#B0563C', label: 'Terracotta' },
  { key: 'plum',    value: '#5B3079', label: 'Plum' },
  { key: 'slate',   value: '#475569', label: 'Slate' },
  { key: 'ink-blue',value: '#1E40AF', label: 'Ink Blue' },
];

const colorOf = (k) => COLORS.find(c => c.key === k)?.value || '#15171F';

// 24 templates
const TEMPLATES = [
  { id: 'monolith',  name: 'Monolith',   category: 'Minimal',   style: 'Single column', color: 'black',    tier: 'free', variant: 'minimal',       popularity: 98 },
  { id: 'helix',     name: 'Helix',      category: 'Minimal',   style: 'Single column', color: 'slate',    tier: 'free', variant: 'minimal',       popularity: 86 },
  { id: 'kepler',    name: 'Kepler',     category: 'Minimal',   style: 'Single column', color: 'navy',     tier: 'pro',  variant: 'minimal',       popularity: 91 },
  { id: 'block',     name: 'Block',      category: 'Minimal',   style: 'Single column', color: 'black',    tier: 'pro',  variant: 'block',         popularity: 88 },
  { id: 'avery',     name: 'Avery',      category: 'Minimal',   style: 'Single column', color: 'forest',   tier: 'pro',  variant: 'block',         popularity: 72 },

  { id: 'splash',    name: 'Splash',     category: 'Creative',  style: 'Single column', color: 'plum',     tier: 'pro',  variant: 'splash',        popularity: 84 },
  { id: 'ember',     name: 'Ember',      category: 'Creative',  style: 'Single column', color: 'terra',    tier: 'pro',  variant: 'splash',        popularity: 70 },
  { id: 'romano',    name: 'Romano',     category: 'Creative',  style: 'Single column', color: 'burgundy', tier: 'pro',  variant: 'editorial',     popularity: 79 },
  { id: 'flora',     name: 'Flora',      category: 'Creative',  style: 'Single column', color: 'forest',   tier: 'free', variant: 'editorial',     popularity: 65 },
  { id: 'capri',     name: 'Capri',      category: 'Creative',  style: 'Single column', color: 'ink-blue', tier: 'pro',  variant: 'splash',        popularity: 58 },

  { id: 'whitford',  name: 'Whitford',   category: 'Executive', style: 'Single column', color: 'black',    tier: 'pro',  variant: 'classic',       popularity: 76 },
  { id: 'oxford',    name: 'Oxford',     category: 'Executive', style: 'Single column', color: 'navy',     tier: 'pro',  variant: 'classic',       popularity: 81 },
  { id: 'sterling',  name: 'Sterling',   category: 'Executive', style: 'Two column',    color: 'black',    tier: 'free', variant: 'twocol',        popularity: 74 },
  { id: 'mercer',    name: 'Mercer',     category: 'Executive', style: 'Sidebar',       color: 'slate',    tier: 'pro',  variant: 'sidebar-dark',  popularity: 69 },

  { id: 'console',   name: 'Console',    category: 'Technical', style: 'Single column', color: 'black',    tier: 'free', variant: 'mono',          popularity: 90 },
  { id: 'compile',   name: 'Compile',    category: 'Technical', style: 'Single column', color: 'ink-blue', tier: 'pro',  variant: 'mono',          popularity: 83 },
  { id: 'atlas',     name: 'Atlas',      category: 'Technical', style: 'Two column',    color: 'black',    tier: 'free', variant: 'twocol',        popularity: 87 },
  { id: 'vector',    name: 'Vector',     category: 'Technical', style: 'Sidebar',       color: 'black',    tier: 'pro',  variant: 'sidebar-dark',  popularity: 77 },
  { id: 'mei',       name: 'Mei',        category: 'Technical', style: 'Sidebar',       color: 'forest',   tier: 'pro',  variant: 'sidebar-light', popularity: 62 },

  { id: 'cambridge', name: 'Cambridge',  category: 'Academic',  style: 'Single column', color: 'navy',     tier: 'free', variant: 'academic',      popularity: 71 },
  { id: 'ridley',    name: 'Ridley',     category: 'Academic',  style: 'Single column', color: 'burgundy', tier: 'pro',  variant: 'academic',      popularity: 64 },
  { id: 'oxbridge',  name: 'Oxbridge',   category: 'Academic',  style: 'Single column', color: 'forest',   tier: 'pro',  variant: 'academic',      popularity: 56 },
  { id: 'wells',     name: 'Wells',      category: 'Academic',  style: 'Sidebar',       color: 'slate',    tier: 'free', variant: 'sidebar-light', popularity: 60 },

  { id: 'nova',      name: 'Nova',       category: 'Minimal',   style: 'Two column',    color: 'ink-blue', tier: 'pro',  variant: 'twocol',        popularity: 75 },
];

const CATEGORIES = ['All', 'Minimal', 'Creative', 'Executive', 'Technical', 'Academic'];
const STYLES = ['Single column', 'Two column', 'Sidebar'];
const TIERS = ['All', 'Free', 'Pro'];

const PERSONAS_BY_CATEGORY = {
  Minimal:   { name: 'Eliza Mendoza',  role: 'Senior Product Designer', location: 'Brooklyn, NY' },
  Creative:  { name: 'Priya Nair',     role: 'Brand Designer',          location: 'London, UK' },
  Executive: { name: 'Henry Whitford', role: 'VP Finance',              location: 'New York' },
  Technical: { name: 'alex.kim',       role: 'ML Engineer',             location: 'Toronto' },
  Academic:  { name: 'Dr. Naomi Ridley', role: 'Postdoctoral Researcher', location: 'Cambridge, UK' },
};

/* ---------------- App ---------------- */
function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [stylesSel, setStylesSel] = useState(new Set()); // empty = all
  const [colors, setColors] = useState(new Set());
  const [tier, setTier] = useState('All');
  const [sort, setSort] = useState('popular');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    let r = TEMPLATES.slice();
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      r = r.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.style.toLowerCase().includes(q)
      );
    }
    if (category !== 'All') r = r.filter(t => t.category === category);
    if (stylesSel.size) r = r.filter(t => stylesSel.has(t.style));
    if (colors.size) r = r.filter(t => colors.has(t.color));
    if (tier !== 'All') r = r.filter(t => t.tier === tier.toLowerCase());

    if (sort === 'popular') r.sort((a, b) => b.popularity - a.popularity);
    else if (sort === 'name')  r.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'new')   r.reverse();
    return r;
  }, [query, category, stylesSel, colors, tier, sort]);

  const selected = TEMPLATES.find(t => t.id === selectedId);

  const counts = useMemo(() => {
    const byCat = { All: TEMPLATES.length };
    CATEGORIES.slice(1).forEach(c => byCat[c] = TEMPLATES.filter(t => t.category === c).length);
    return byCat;
  }, []);

  const toggleSet = (setter, value) => {
    setter(prev => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value); else next.add(value);
      return next;
    });
  };

  return (
    <>
      <Topbar/>
      <div className="shell">
        <Sidebar
          query={query} setQuery={setQuery}
          category={category} setCategory={setCategory}
          counts={counts}
          stylesSel={stylesSel} toggleStyle={(v) => toggleSet(setStylesSel, v)}
          colors={colors} toggleColor={(v) => toggleSet(setColors, v)}
          tier={tier} setTier={setTier}
        />
        <Main
          items={filtered}
          total={TEMPLATES.length}
          sort={sort} setSort={setSort}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      <BottomBar selected={selected} onClose={() => setSelectedId(null)}/>
    </>
  );
}

/* ---------------- Topbar ---------------- */
function Topbar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <a href="index.html" className="brand">
            <span className="brand-mark"></span>
            Vellum
          </a>
          <div className="topbar-nav">
            <a href="Templates.html" className="active">Templates</a>
            <a href="index.html#how">How it works</a>
            <a href="index.html#pricing">Pricing</a>
            <a href="#">Examples</a>
          </div>
        </div>
        <div className="topbar-actions">
          <a href="#" className="btn btn-ghost btn-sm">Sign in</a>
          <a href="#" className="btn btn-primary btn-sm">Get started <GIcon.Arrow/></a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Sidebar ---------------- */
function Sidebar({ query, setQuery, category, setCategory, counts, stylesSel, toggleStyle, colors, toggleColor, tier, setTier }) {
  return (
    <aside className="sidebar">
      <div className="search">
        <GIcon.Search/>
        <input
          placeholder="Search templates..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <kbd>⌘K</kbd>
      </div>

      <div className="filter-section">
        <div className="filter-label">Category</div>
        <div className="filter-options">
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`filter-opt ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              <span>{c}</span>
              <span className="filter-count">{counts[c]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">Style</div>
        <div className="style-row">
          {STYLES.map(s => (
            <button
              key={s}
              className={`pill ${stylesSel.has(s) ? 'active' : ''}`}
              onClick={() => toggleStyle(s)}
            >{s}</button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">
          <span>Color</span>
          {colors.size > 0 && (
            <button
              onClick={() => colors.forEach(c => toggleColor(c))}
              style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', color: 'var(--ink-3)', cursor: 'pointer', textTransform: 'none', letterSpacing: 0, fontSize: 11, fontFamily: 'Geist' }}
            >
              Clear
            </button>
          )}
        </div>
        <div className="color-row">
          {COLORS.map(c => (
            <button
              key={c.key}
              className={`color-dot ${colors.has(c.key) ? 'active' : ''}`}
              style={{ background: c.value }}
              onClick={() => toggleColor(c.key)}
              title={c.label}
              aria-label={c.label}
            />
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-label">Tier</div>
        <div className="tier-row">
          {TIERS.map(t => (
            <button
              key={t}
              className={`pill ${tier === t ? 'active' : ''}`}
              onClick={() => setTier(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 32, padding: 14,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <div style={{ width: 14, height: 14, borderRadius: 4, background: 'linear-gradient(135deg, var(--gold-1), var(--gold-2))' }}/>
          <span style={{ fontWeight: 500, color: 'var(--ink)' }}>Vellum Pro</span>
        </div>
        Unlock all 18 Pro templates plus AI tailoring for any job posting.
        <a href="index.html#pricing" style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          marginTop: 8, color: 'var(--ink)', fontWeight: 500, fontSize: 12.5,
        }}>
          See plans <GIcon.Arrow/>
        </a>
      </div>
    </aside>
  );
}

/* ---------------- Main ---------------- */
function Main({ items, total, sort, setSort, selectedId, onSelect }) {
  return (
    <main className="main">
      <div className="main-head">
        <div>
          <h1>Choose your template</h1>
          <div className="count">
            <strong>{items.length}</strong> of {total} templates
          </div>
        </div>
        <div className="sort">
          <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Most popular</option>
            <option value="new">Newest</option>
            <option value="name">Name (A–Z)</option>
          </select>
          <GIcon.Chev className="chev"/>
        </div>
      </div>

      <div className="grid">
        {items.length === 0 && (
          <div className="empty">
            <h3>No templates match those filters</h3>
            <div style={{ fontSize: 14 }}>Try widening the category or clearing the color picker.</div>
          </div>
        )}
        {items.map(t => (
          <Card
            key={t.id}
            template={t}
            selected={selectedId === t.id}
            onSelect={() => onSelect(t.id)}
          />
        ))}
      </div>
    </main>
  );
}

/* ---------------- Card ---------------- */
function Card({ template, selected, onSelect }) {
  const persona = PERSONAS_BY_CATEGORY[template.category] || PERSONAS_BY_CATEGORY.Minimal;
  return (
    <div className={`card ${selected ? 'selected' : ''}`} onClick={onSelect}>
      <div className="card-thumb-wrap">
        <div className="card-thumb">
          <Thumb
            variant={template.variant}
            accent={colorOf(template.color)}
            name={persona.name}
            role={persona.role}
            location={persona.location}
          />
        </div>

        {template.tier === 'pro'
          ? <div className="badge badge-pro">PRO</div>
          : <div className="badge badge-free">FREE</div>}

        {template.tier === 'pro' && (
          <div className="pro-lock">
            <div className="pro-lock-inner">
              <GIcon.Lock style={{ color: 'var(--gold-2)' }}/>
              Unlock for <span className="price">$3.99</span>
            </div>
          </div>
        )}

        <div className="card-overlay">
          <button className="overlay-use" onClick={(e) => { e.stopPropagation(); onSelect(); }}>
            {template.tier === 'pro' ? 'Unlock & Use' : 'Use This Template'} <GIcon.Arrow/>
          </button>
          <button className="overlay-icon" onClick={(e) => e.stopPropagation()} aria-label="Preview">
            <GIcon.Eye/>
          </button>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-name">{template.name}</div>
        <div className="card-sub">
          {template.category}
          <span className="dot"/>
          {template.style}
        </div>
      </div>
    </div>
  );
}

/* ---------------- BottomBar ---------------- */
function BottomBar({ selected, onClose }) {
  // Keep last selected mounted while sliding out
  const [last, setLast] = useState(selected);
  useEffect(() => {
    if (selected) setLast(selected);
  }, [selected]);
  const t = selected || last;
  if (!t) return null;
  const persona = PERSONAS_BY_CATEGORY[t.category] || PERSONAS_BY_CATEGORY.Minimal;
  return (
    <div className={`bottombar ${selected ? 'show' : ''}`}>
      <div className="bottombar-info">
        <div className="bottombar-thumb">
          <div style={{ position: 'relative', width: 32, height: 42, transform: 'scale(0.08)', transformOrigin: 'top left' }}>
            <div style={{ position: 'absolute', width: 400, height: 525, top: 0, left: 0 }}>
              <Thumb
                variant={t.variant}
                accent={colorOf(t.color)}
                name={persona.name}
                role={persona.role}
                location={persona.location}
              />
            </div>
          </div>
        </div>
        <div className="bottombar-text">
          <div className="label">Selected</div>
          <div className="name">{t.name} <span style={{
            fontFamily: 'Geist Mono', fontSize: 10, marginLeft: 8,
            padding: '2px 6px', borderRadius: 4,
            background: t.tier === 'pro' ? 'linear-gradient(135deg, var(--gold-1), var(--gold-2))' : 'rgba(255,255,255,0.10)',
            color: t.tier === 'pro' ? '#2A1F08' : 'rgba(255,255,255,0.7)',
            letterSpacing: '0.12em', verticalAlign: 'middle',
            textTransform: 'uppercase',
          }}>{t.tier}</span></div>
        </div>
      </div>
      <div className="bottombar-actions">
        <button className="btn btn-ghost" onClick={onClose}>Clear</button>
        <button className="btn btn-primary btn-lg" onClick={() => { window.location.href = 'Builder.html'; }}>
          Continue with this template <GIcon.Arrow/>
        </button>
      </div>
    </div>
  );
}

/* ---------------- Mount ---------------- */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
