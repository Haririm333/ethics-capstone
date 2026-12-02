import { BasisTag } from '../components/BasisTag';
import { Citation } from '../components/Citation';
import { HEADLINE_INDICATORS } from '../data/indicators';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { RouteId } from '../data/types';

interface OverviewSectionProps {
  commitmentsAdoptedCount: number;
  reviewStepsCompletedCount: number;
  activeProjectName: string;
  onNavigate: (route: RouteId) => void;
  onNavigateSource: (sourceId: number) => void;
  onSelectIndicator: (indicatorId: string) => void;
}

export function OverviewSection({
  commitmentsAdoptedCount,
  reviewStepsCompletedCount,
  activeProjectName,
  onNavigate,
  onNavigateSource,
  onSelectIndicator,
}: OverviewSectionProps) {
  return (
    <section aria-labelledby="overview-heading">
      <div className="section-header">
        <h1 id="overview-heading">Overview</h1>
        <span className="section-meta">{DATA_AS_OF_LABEL}</span>
      </div>

      <div className="panel">
        <p style={{ marginBottom: 0 }}>
          This bulletin tracks empirical indicators on global chemicals, waste, and pollution
          alongside the institutional rollout of the 2025 Intergovernmental Science-Policy Panel on
          Chemicals, Waste and Pollution (ISP-CWP)<Citation sourceId={7} onNavigateSource={onNavigateSource} />.
          Prepared as the working companion to a Professional Ethics capstone, it connects published
          exposure, mortality, and waste-cost data<Citation sourceId={1} onNavigateSource={onNavigateSource} />
          <Citation sourceId={3} onNavigateSource={onNavigateSource} /> to project-level engineering duties,
          professional commitments, and historical failures of industrial accountability.
        </p>
      </div>

      <div className="guiding-question-box">
        <div className="guiding-question-label">Guiding ethical question</div>
        <p className="guiding-question-text">
          “What do engineers owe the public when chemicals outgrow our ability to manage them?”
        </p>
      </div>

      <div className="progress-line" aria-label="Saved workspace progress">
        <div className="progress-line-item">
          Commitments adopted:{' '}
          <strong>{commitmentsAdoptedCount} of 6</strong>{' '}
          <a
            href="#/commitments"
            className="small"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('commitments');
            }}
          >
            Open tracker
          </a>
        </div>
        <div className="progress-line-item">
          Review steps completed:{' '}
          <strong>{reviewStepsCompletedCount} of 4</strong>{' '}
          <span className="small muted">({activeProjectName || 'Untitled project'})</span>{' '}
          <a
            href="#/review"
            className="small"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('review');
            }}
          >
            Open review
          </a>
        </div>
      </div>

      <div className="panel-header">
        <h2>Headline indicators</h2>
        <a
          href="#/indicators"
          className="small"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('indicators');
          }}
        >
          View full indicator tracker
        </a>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Indicator</th>
              <th>Latest value</th>
              <th>Year</th>
              <th>Basis</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {HEADLINE_INDICATORS.map((row) => (
              <tr
                key={row.id}
                className="table-row-clickable"
                onClick={() => onSelectIndicator(row.indicatorId)}
                title="Open in Indicator tracker"
              >
                <td>
                  <strong>{row.name}</strong>
                </td>
                <td className="tabular">{row.latestValue}</td>
                <td className="tabular">{row.year}</td>
                <td>
                  <BasisTag basis={row.basis} />
                </td>
                <td>
                  {row.sourceShort}
                  <Citation sourceId={row.sourceId} onNavigateSource={onNavigateSource} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="small muted mt-2">
        Select any headline row to inspect its baseline, projections, chart, and full source note in the{' '}
        <a
          href="#/indicators"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('indicators');
          }}
        >
          Indicator tracker
        </a>
        .
      </p>
    </section>
  );
}
