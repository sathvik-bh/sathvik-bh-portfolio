import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { SKILL_GROUPS, type SkillItem } from '../../data/skills';
import { scrollToTarget } from '../../utils/scrollEngine';

type SkillFilter = 'all' | 'build' | 'learning';

interface SkillsSectionProps {
  onSelectProject?: (projectId: string) => void;
}

export function SkillsSection({ onSelectProject }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(
    () =>
      SKILL_GROUPS[1]?.items[1] ?? {
        name: 'Three.js',
        context: 'Procedural geometries, planetary renders, and 5-hall 3D virtual museums.',
        projectIds: ['cosmos', 'heritagelens'],
      }
  );

  const visibleGroups = SKILL_GROUPS.filter((g) =>
    filter === 'all' ? true : g.stage === filter
  );

  const connectedProjects = PROJECTS.filter((p) =>
    selectedSkill.projectIds.includes(p.id)
  );

  const handleJumpToProject = (projectId: string) => {
    onSelectProject?.(projectId);
    scrollToTarget(`#project-${projectId}`);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1440px] border-t border-[var(--border)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="tech-label text-[var(--accent)]">
            04 — Technical Skills
          </span>
          <h2
            id="skills-heading"
            data-reveal
            className="display-section mt-4 text-[var(--text-primary)]"
          >
            Tools in practice &amp;{' '}
            <em className="font-serif-editorial text-[var(--accent)]">
              active
            </em>{' '}
            inquiry.
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by stage"
          className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-[8px] border border-[var(--border)] bg-[var(--bg-secondary)] p-1 sm:rounded-full"
        >
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'build', label: 'In Practice' },
              { id: 'learning', label: 'Active Study' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`tech-label rounded-full px-3.5 py-1.5 text-[10px] transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Skill-to-Project Inspector Bar */}
      <div
        data-reveal
        aria-live="polite"
        className="mb-10 grid grid-cols-1 gap-6 rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/75 p-5 sm:p-6 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-6">
          <span className="tech-label text-[10px] text-[var(--accent)]">
            SKILL CONNECTION MATRIX // SELECT ANY SKILL BELOW
          </span>
          <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
            {selectedSkill.name}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {selectedSkill.context}
          </p>
        </div>

        <div className="border-t border-[var(--border)] pt-4 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <span className="tech-label text-[10px] text-[var(--text-muted)]">
            CONNECTED REPOSITORIES ({connectedProjects.length})
          </span>

          {connectedProjects.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2.5">
              {connectedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleJumpToProject(proj.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                    {proj.index}
                  </span>
                  <span>{proj.title}</span>
                  <ArrowDownRight size={13} />
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="text-xs text-[var(--text-secondary)]">
                Applied across coursework, algorithmic drills, and foundational scripts.
              </span>
              {selectedSkill.name === 'C' || selectedSkill.name === 'Python' ? (
                <a
                  href="https://github.com/sathvik-bh/C-PROGRAMS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium text-[var(--accent)]"
                >
                  <span>C-PROGRAMS</span>
                  <ArrowUpRight size={12} />
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Skill Groups */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visibleGroups.map((group, idx) => (
          <div
            key={group.id}
            data-reveal
            style={{ '--i': idx } as React.CSSProperties}
            className="flex flex-col justify-between rounded-[6px] border border-[var(--border)] bg-[var(--bg-secondary)]/50 p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span
                  className={`tech-label ${
                    group.stage === 'learning'
                      ? 'text-[var(--copper)]'
                      : 'text-[var(--accent)]'
                  }`}
                >
                  0{idx + 1} //{' '}
                  {group.stage === 'learning'
                    ? 'CURRENTLY DEEPENING'
                    : 'IN PRACTICE'}
                </span>
                <span className="tech-label text-[var(--text-muted)]">
                  {group.items.length} ITEMS
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {group.category}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {group.summary}
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const isSelected = selectedSkill.name === item.name;
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(item)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-2 rounded-[4px] border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.projectIds.length > 0 && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected ? 'bg-[var(--accent)]' : 'bg-[var(--copper)]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
