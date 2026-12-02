import { useState } from 'react';
import { Citation } from '../components/Citation';
import { StatusTag } from '../components/StatusTag';
import {
  FRAMEWORK_AT_A_GLANCE,
  MILESTONES,
  computeMilestoneStatus,
} from '../data/milestones';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { MilestoneManualStatus, MilestoneUserState } from '../data/types';
import type { MilestonesStateMap } from '../state/storage';

interface MilestonesSectionProps {
  milestonesState: MilestonesStateMap;
  onUpdateMilestone: (id: string, patch: Partial<MilestoneUserState>) => void;
  onNavigateSource: (sourceId: number) => void;
}

const OVERRIDE_OPTIONS: { value: MilestoneManualStatus; label: string }[] = [
  { value: 'auto', label: 'Automatic (from today’s date)' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Adjourned without report', label: 'Adjourned without report' },
  { value: 'Date passed, outcome to be confirmed', label: 'Date passed, outcome to be confirmed' },
  { value: 'In session', label: 'In session' },
  { value: 'Scheduled', label: 'Scheduled' },
];

export function MilestonesSection({
  milestonesState,
  onUpdateMilestone,
  onNavigateSource,
}: MilestonesSectionProps) {
  const [referenceDate] = useState(() => new Date());
  const todayFormatted = referenceDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section aria-labelledby="milestones-heading">
      <div className="section-header">
        <h1 id="milestones-heading">ISP-CWP milestone tracker</h1>
        <span className="section-meta">
          {DATA_AS_OF_LABEL} · Computed against {todayFormatted}
        </span>
      </div>

      <div className="milestones-grid">
        <div>
          <ol className="timeline-list">
            {MILESTONES.map((ms) => {
              const userState = milestonesState[ms.id];
              const computed = computeMilestoneStatus(ms, referenceDate);
              const isAuto = !userState || userState.manualStatus === 'auto';
              const activeLabel = isAuto ? computed.label : userState.manualStatus;
              const isWarning = isAuto
                ? computed.isWarning
                : activeLabel === 'Date passed, outcome to be confirmed' ||
                  activeLabel === 'Adjourned without report';

              const markerClass = isWarning
                ? 'timeline-marker timeline-marker--warning'
                : activeLabel === 'Completed'
                  ? 'timeline-marker timeline-marker--filled'
                  : 'timeline-marker';

              const tagTone = isWarning
                ? 'warning'
                : activeLabel === 'Completed'
                  ? 'accent'
                  : 'neutral';

              const linkHref = userState?.customSourceUrl || ms.officialUrl;

              return (
                <li key={ms.id} className="timeline-item">
                  <span className={markerClass} aria-hidden="true" />
                  <div className="panel-header" style={{ marginBottom: 6 }}>
                    <span className="small tabular muted">
                      <strong>{ms.dateDisplay}</strong> · {ms.location}
                    </span>
                    <StatusTag label={activeLabel} tone={tagTone} />
                  </div>

                  <h3 style={{ marginBottom: 6 }}>
                    {ms.title}
                    <Citation sourceId={ms.sourceId} onNavigateSource={onNavigateSource} />
                  </h3>

                  <p className="small" style={{ marginBottom: 10 }}>
                    {ms.summary}
                  </p>

                  <div className="small mb-2">
                    Official record:{' '}
                    <a href={linkHref} target="_blank" rel="noreferrer">
                      {ms.officialUrlLabel}
                    </a>
                  </div>

                  <div
                    className="panel-subtle"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                      gap: '8px 12px',
                    }}
                  >
                    <label className="small">
                      <span className="muted" style={{ display: 'block', marginBottom: 2 }}>
                        Status override
                      </span>
                      <select
                        className="select"
                        value={userState?.manualStatus ?? 'auto'}
                        onChange={(e) =>
                          onUpdateMilestone(ms.id, {
                            manualStatus: e.target.value as MilestoneManualStatus,
                          })
                        }
                      >
                        {OVERRIDE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="small">
                      <span className="muted" style={{ display: 'block', marginBottom: 2 }}>
                        Last verified
                      </span>
                      <input
                        type="date"
                        className="input tabular"
                        value={userState?.lastVerified ?? ''}
                        onChange={(e) =>
                          onUpdateMilestone(ms.id, { lastVerified: e.target.value })
                        }
                      />
                    </label>

                    <label className="small" style={{ gridColumn: '1 / -1' }}>
                      <span className="muted" style={{ display: 'block', marginBottom: 2 }}>
                        Source link
                      </span>
                      <input
                        type="url"
                        className="input"
                        placeholder="https://www.unep.org/isp-cwp"
                        value={userState?.customSourceUrl ?? ms.officialUrl}
                        onChange={(e) =>
                          onUpdateMilestone(ms.id, { customSourceUrl: e.target.value })
                        }
                      />
                    </label>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="panel" aria-labelledby="framework-glance-heading">
          <h2 id="framework-glance-heading" className="mb-2">
            Framework at a glance
          </h2>
          <dl className="definition-list">
            {FRAMEWORK_AT_A_GLANCE.map((item) => (
              <div key={item.term} style={{ marginTop: 12 }}>
                <dt>{item.term}</dt>
                <dd>
                  {item.detail}
                  {item.sourceId ? (
                    <Citation sourceId={item.sourceId} onNavigateSource={onNavigateSource} />
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
