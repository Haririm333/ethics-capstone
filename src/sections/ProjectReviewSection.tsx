import { useState } from 'react';
import { BasisTag } from '../components/BasisTag';
import { Citation } from '../components/Citation';
import { StatusTag } from '../components/StatusTag';
import {
  ETHICAL_PRINCIPLES,
  OVERARCHING_RULES,
  REVIEW_PINNED_BANNER,
  REVIEW_STEPS,
} from '../data/review';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { ReviewStepDefinition, SavedProjectReview } from '../data/types';
import {
  countCompletedReviewSteps,
  isReviewStepCompleted,
} from '../state/storage';

interface ProjectReviewSectionProps {
  reviews: SavedProjectReview[];
  activeReview: SavedProjectReview;
  onSelectReview: (reviewId: string) => void;
  onCreateReview: (name: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onUpdateProjectName: (name: string) => void;
  onToggleChecklistItem: (stepId: ReviewStepDefinition['id'], itemId: string) => void;
  onUpdateStepNotes: (stepId: ReviewStepDefinition['id'], notes: string) => void;
  onNavigateSource: (sourceId: number) => void;
}

export function ProjectReviewSection({
  reviews,
  activeReview,
  onSelectReview,
  onCreateReview,
  onDeleteReview,
  onUpdateProjectName,
  onToggleChecklistItem,
  onUpdateStepNotes,
  onNavigateSource,
}: ProjectReviewSectionProps) {
  const [activeStepId, setActiveStepId] = useState<ReviewStepDefinition['id']>('identify');
  const [newReviewName, setNewReviewName] = useState('');
  const [showPrintableSummary, setShowPrintableSummary] = useState(false);

  const activeStep =
    REVIEW_STEPS.find((s) => s.id === activeStepId) ?? REVIEW_STEPS[0];

  const completedStepsCount = countCompletedReviewSteps(activeReview);

  const handleCreate = () => {
    const trimmed = newReviewName.trim();
    if (!trimmed) return;
    onCreateReview(trimmed);
    setNewReviewName('');
  };

  const handleExportPrintable = () => {
    setShowPrintableSummary(true);
    window.setTimeout(() => {
      window.print();
    }, 80);
  };

  return (
    <section aria-labelledby="review-heading">
      <div className="section-header">
        <h1 id="review-heading">Project ethics review</h1>
        <span className="section-meta">
          {DATA_AS_OF_LABEL} · {completedStepsCount} of 4 steps completed
        </span>
      </div>

      {/* Pinned banner across all steps */}
      <div className="safety-banner" role="note" aria-label="Safety principle">
        <strong>Safety first:</strong>{' '}
        {REVIEW_PINNED_BANNER.replace(/^Safety first:\s*/i, '')}
      </div>

      {/* Saved named reviews bar */}
      <div className="panel no-print">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px 16px',
            alignItems: 'end',
          }}
        >
          <label className="small">
            <span className="muted" style={{ display: 'block', marginBottom: 4 }}>
              Active project name
            </span>
            <input
              type="text"
              className="input"
              value={activeReview.projectName}
              onChange={(e) => onUpdateProjectName(e.target.value)}
              placeholder="Enter project or process name"
            />
          </label>

          <label className="small">
            <span className="muted" style={{ display: 'block', marginBottom: 4 }}>
              Saved reviews ({reviews.length})
            </span>
            <select
              className="select"
              value={activeReview.id}
              onChange={(e) => onSelectReview(e.target.value)}
            >
              {reviews.map((rev) => (
                <option key={rev.id} value={rev.id}>
                  {rev.projectName || 'Untitled project'} ({countCompletedReviewSteps(rev)}/4 steps)
                </option>
              ))}
            </select>
          </label>

          <div className="small">
            <span className="muted" style={{ display: 'block', marginBottom: 4 }}>
              Save new named review
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                type="text"
                className="input"
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                placeholder="New review title"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCreate();
                  }
                }}
              />
              <button type="button" className="btn" onClick={handleCreate}>
                New
              </button>
            </div>
          </div>
        </div>

        <div
          className="mt-2"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            paddingTop: 12,
            borderTop: '1px solid #D9D5CC',
          }}
        >
          <span className="small muted tabular">
            Last updated: {activeReview.updatedAt} · A step is marked Completed when all its items
            are checked.
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {reviews.length > 1 ? (
              <button
                type="button"
                className="btn btn-small"
                onClick={() => onDeleteReview(activeReview.id)}
              >
                Delete active review
              </button>
            ) : null}
            <button
              type="button"
              className="btn btn-small"
              onClick={() => setShowPrintableSummary((prev) => !prev)}
            >
              {showPrintableSummary ? 'Hide printable summary' : 'Preview printable summary'}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={handleExportPrintable}
            >
              Export as printable summary
            </button>
          </div>
        </div>
      </div>

      {/* Step progress indicator */}
      <div className="step-progress-bar no-print" role="tablist" aria-label="Review steps">
        {REVIEW_STEPS.map((step) => {
          const response = activeReview.steps[step.id];
          const checkedCount = response?.checkedItemIds.length ?? 0;
          const totalCount = step.items.length;
          const completed = isReviewStepCompleted(activeReview, step);
          const statusLabel = completed
            ? 'Completed'
            : checkedCount > 0
              ? 'In progress'
              : 'Not started';

          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={activeStep.id === step.id}
              aria-current={activeStep.id === step.id ? 'step' : undefined}
              className="step-progress-cell"
              onClick={() => setActiveStepId(step.id)}
            >
              <div className="small muted tabular" style={{ marginBottom: 4 }}>
                Step {step.stepNumber} · {checkedCount}/{totalCount}
              </div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{step.title}</div>
              <StatusTag
                label={statusLabel}
                tone={completed ? 'accent' : 'neutral'}
              />
            </button>
          );
        })}
      </div>

      {/* Active step interactive card */}
      <div className="panel screen-only-when-printing">
        <div className="panel-header">
          <div>
            <div className="small muted">Step {activeStep.stepNumber} of 4</div>
            <h2>{activeStep.title}</h2>
          </div>
          <StatusTag
            label={
              isReviewStepCompleted(activeReview, activeStep)
                ? 'Completed'
                : (activeReview.steps[activeStep.id]?.checkedItemIds.length ?? 0) > 0
                  ? 'In progress'
                  : 'Not started'
            }
            tone={isReviewStepCompleted(activeReview, activeStep) ? 'accent' : 'neutral'}
          />
        </div>

        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem', marginBottom: 12 }}>
          “{activeStep.guidingQuestion}”
        </p>

        <div
          className="panel-subtle mb-2"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          <div className="small">
            <span className="muted" style={{ display: 'block' }}>
              Typical action
            </span>
            <strong>{activeStep.action}</strong>
          </div>
          <div className="small">
            <span className="muted" style={{ display: 'block' }}>
              Engineering duty
            </span>
            <strong>{activeStep.duty}</strong>
          </div>
        </div>

        <ul className="checklist-list">
          {activeStep.items.map((item) => {
            const checked =
              activeReview.steps[activeStep.id]?.checkedItemIds.includes(item.id) ?? false;
            return (
              <li key={item.id} className="checklist-item">
                <label className="checklist-label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklistItem(activeStep.id, item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              </li>
            );
          })}
        </ul>

        <label className="small">
          <span className="muted" style={{ display: 'block', marginBottom: 4 }}>
            Step notes and evidence log
          </span>
          <textarea
            className="textarea"
            value={activeReview.steps[activeStep.id]?.notes ?? ''}
            onChange={(e) => onUpdateStepNotes(activeStep.id, e.target.value)}
            placeholder="Record hazard data, alternatives considered, community feedback, or residual risks..."
          />
        </label>

        <div
          className="mt-2 no-print"
          style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}
        >
          <button
            type="button"
            className="btn btn-small"
            disabled={activeStep.stepNumber === 1}
            onClick={() => {
              const prev = REVIEW_STEPS.find(
                (s) => s.stepNumber === activeStep.stepNumber - 1
              );
              if (prev) setActiveStepId(prev.id);
            }}
          >
            Previous step
          </button>
          <button
            type="button"
            className="btn btn-small"
            disabled={activeStep.stepNumber === 4}
            onClick={() => {
              const next = REVIEW_STEPS.find(
                (s) => s.stepNumber === activeStep.stepNumber + 1
              );
              if (next) setActiveStepId(next.id);
            }}
          >
            Next step
          </button>
        </div>
      </div>

      {/* Printable summary (always rendered in print; toggleable preview on screen) */}
      <div
        className={`panel ${showPrintableSummary ? '' : 'print-only'}`}
        aria-label="Printable project ethics review summary"
      >
        <div className="panel-header">
          <div>
            <div className="small muted">Printable ethics review record</div>
            <h2>{activeReview.projectName || 'Untitled engineering project'}</h2>
          </div>
          <span className="small tabular muted">
            Completed steps: {completedStepsCount} of 4 · Updated {activeReview.updatedAt}
          </span>
        </div>

        {REVIEW_STEPS.map((step) => {
          const resp = activeReview.steps[step.id];
          const done = isReviewStepCompleted(activeReview, step);
          return (
            <div
              key={step.id}
              style={{
                paddingTop: 12,
                marginTop: 12,
                borderTop: '1px solid #D9D5CC',
              }}
            >
              <div className="panel-header" style={{ marginBottom: 4 }}>
                <h3>
                  Step {step.stepNumber}: {step.title} — “{step.guidingQuestion}”
                </h3>
                <StatusTag label={done ? 'Completed' : 'Incomplete'} />
              </div>
              <p className="small muted" style={{ marginBottom: 6 }}>
                Action: {step.action} · Duty: {step.duty}
              </p>
              <ul style={{ margin: '0 0 6px', paddingLeft: 20 }} className="small">
                {step.items.map((item) => {
                  const isChecked = resp?.checkedItemIds.includes(item.id) ?? false;
                  return (
                    <li key={item.id}>
                      [{isChecked ? 'X' : ' '}] {item.label}
                    </li>
                  );
                })}
              </ul>
              <p className="small" style={{ marginBottom: 0 }}>
                <strong>Notes:</strong>{' '}
                {resp?.notes?.trim() ? resp.notes : 'No notes recorded.'}
              </p>
            </div>
          );
        })}
      </div>

      {/* Principles panel */}
      <div className="panel">
        <div className="panel-header">
          <h2>Principles and empirical basis</h2>
          <span className="small muted">Overarching rules: Precaution · Accountability</span>
        </div>

        <div className="principles-grid mb-2">
          {ETHICAL_PRINCIPLES.map((item) => (
            <div key={item.id} className="panel-subtle">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <h3>{item.principle}</h3>
                <BasisTag basis={item.basis} />
              </div>
              <p className="small" style={{ marginBottom: 0 }}>
                {item.evidence}
                <Citation sourceId={item.sourceId} onNavigateSource={onNavigateSource} />
              </p>
            </div>
          ))}
        </div>

        <div className="panel-subtle">
          <h3 className="mb-1">Two overarching rules</h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 16,
            }}
          >
            {OVERARCHING_RULES.map((rule) => (
              <div key={rule.name} className="small">
                <strong>{rule.name}:</strong> {rule.description}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
