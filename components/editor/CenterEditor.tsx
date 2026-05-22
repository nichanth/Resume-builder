'use client';

import { SectionCard } from './SectionCard';
import { PersonalEditor } from './sections/PersonalEditor';
import { SummaryEditor } from './sections/SummaryEditor';
import { ExperienceEditor } from './sections/ExperienceEditor';
import { EducationEditor } from './sections/EducationEditor';
import { SkillsEditor } from './sections/SkillsEditor';
import { CertificationsEditor } from './sections/CertificationsEditor';
import { ProjectsEditor } from './sections/ProjectsEditor';
import { AchievementsEditor } from './sections/AchievementsEditor';
import { LanguagesEditor } from './sections/LanguagesEditor';
import type { Resume, ResumeSection } from '@/lib/types';

interface CenterEditorProps {
  resume: Resume;
  sectionRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  dragId: string | null;
  overId: string | null;
  onDragStart: (id: string) => void;
  onDragOver: (id: string) => void;
  onDragEnd: () => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  setField: (path: (string | number)[], value: unknown) => void;
  setResume: (updater: (prev: Resume) => Resume) => void;
  updateEntry: (key: string, i: number, field: string, value: unknown) => void;
  addEntry: (key: string, template: object) => void;
  removeEntry: (key: string, i: number) => void;
  reorderEntry: (key: string, from: number, to: number) => void;
  activeId: string;
  setActiveId: (id: string) => void;
}

function SectionBody({
  section, resume, setField, updateEntry, addEntry, removeEntry, reorderEntry,
}: {
  section: ResumeSection;
  resume: Resume;
  setField: (path: (string | number)[], value: unknown) => void;
  setResume: (updater: (prev: Resume) => Resume) => void;
  updateEntry: (key: string, i: number, field: string, value: unknown) => void;
  addEntry: (key: string, template: object) => void;
  removeEntry: (key: string, i: number) => void;
  reorderEntry: (key: string, from: number, to: number) => void;
}) {
  switch (section.type) {
    case 'personal':
      return <PersonalEditor data={resume.personal} update={(k, v) => setField(['personal', k], v)} />;
    case 'summary':
      return <SummaryEditor value={resume.summary ?? ''} onChange={(v) => setField(['summary'], v)} />;
    case 'experience':
      return (
        <ExperienceEditor
          entries={resume.experience}
          update={(i, field, value) => updateEntry('experience', i, field, value)}
          add={() => addEntry('experience', { company: '', role: '', location: '', start: '', end: '', bullets: [''] })}
          remove={(i) => removeEntry('experience', i)}
          reorder={(from, to) => reorderEntry('experience', from, to)}
        />
      );
    case 'education':
      return (
        <EducationEditor
          entries={resume.education}
          update={(i, field, value) => updateEntry('education', i, field, value)}
          add={() => addEntry('education', { school: '', degree: '', field: '', dates: '' })}
          remove={(i) => removeEntry('education', i)}
          reorder={(from, to) => reorderEntry('education', from, to)}
        />
      );
    case 'skills':
      return <SkillsEditor skills={resume.skills} onChange={(v) => setField(['skills'], v)} />;
    case 'certifications':
      return (
        <CertificationsEditor
          entries={resume.certifications}
          update={(i, field, value) => updateEntry('certifications', i, field, value)}
          add={() => addEntry('certifications', { name: '', issuer: '', year: '' })}
          remove={(i) => removeEntry('certifications', i)}
          reorder={(from, to) => reorderEntry('certifications', from, to)}
        />
      );
    case 'projects':
      return (
        <ProjectsEditor
          entries={resume.projects}
          update={(i, field, value) => updateEntry('projects', i, field, value)}
          add={() => addEntry('projects', { name: '', year: '', description: '' })}
          remove={(i) => removeEntry('projects', i)}
          reorder={(from, to) => reorderEntry('projects', from, to)}
        />
      );
    case 'achievements':
      return <AchievementsEditor items={resume.achievements} onChange={(v) => setField(['achievements'], v)} />;
    case 'languages':
      return (
        <LanguagesEditor
          entries={resume.languages}
          update={(i, field, value) => updateEntry('languages', i, field, value)}
          add={() => addEntry('languages', { name: '', level: '' })}
          remove={(i) => removeEntry('languages', i)}
        />
      );
    default:
      return null;
  }
}

export function CenterEditor({
  resume, sectionRefs, dragId, overId,
  onDragStart, onDragOver, onDragEnd, onToggle, onDelete,
  setField, setResume, updateEntry, addEntry, removeEntry, reorderEntry,
  setActiveId,
}: CenterEditorProps) {
  return (
    <section className="center">
      <div className="center-inner">
        {resume.sections.map(sec => {
          const setRef = (el: HTMLDivElement | null) => { sectionRefs.current[sec.id] = el; };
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
