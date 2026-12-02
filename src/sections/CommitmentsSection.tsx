import { BasisTag } from '../components/BasisTag';
import { Citation } from '../components/Citation';
import { StatusTag } from '../components/StatusTag';
import { WasteCostBarChart } from '../components/SvgCharts';
import { WASTE_COST_SCENARIOS } from '../data/indicators';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { CommitmentItem, CommitmentStatus } from '../data/types';

interface CommitmentsSectionProps {
  commitments: CommitmentItem[];
  onUpdateCommitment: (id: number, patch: Partial<CommitmentItem>) => void;
  onResetCommitments: () => void;
  onNavigateSource: (sourceId: number) => void;
}

const STATUS_OPTIONS: CommitmentStatus[] = ['Not started', 'In progress', 'Adopted'];

export function CommitmentsSection({
  commitments,
  onUpdateCommitment,
  onResetCommitments,
  onNavigateSource,
}: CommitmentsSectionProps) {
  const adoptedCount = commitments.filter((c) => c.status === 'Adopted').length;

  return (
    <section aria-labelledby="commitments-heading">
      <div className="section-header">
        <h1 id="commitments-heading">Commitments tracker</h1>
        <span className="section-meta">
          {DATA_AS_OF_LABEL} · Adopted: {adoptedCount} of 6
        </span>
      </div>

      <div className="panel-header">
        <p className="small muted" style={{ marginBottom: 0 }}>
          All fields save automatically to browser storage. Select a status or edit owner, next
          action, and notes inline.
        </p>
        <button
          type="button"
          className="btn btn-small no-print"
          onClick={onResetCommitments}
        >
          Reset fields
        </button>
      </div>

      <div className="table-wrap mb-3">
        <table>
          <thead>
            <tr>
              <th style={{ minWidth: 130 }}>Commitment</th>
              <th style={{ minWidth: 190 }}>What it means</th>
              <th style={{ minWidth: 140 }}>Status</th>
              <th style={{ minWidth: 120 }}>Owner</th>
              <th style={{ minWidth: 160 }}>Next action</th>
              <th style={{ minWidth: 170 }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {commitments.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong className="tabular">{item.id}. {item.title}</strong>
                  <div className="mt-1">
                    <StatusTag
                      label={item.status}
                      tone={item.status === 'Adopted' ? 'accent' : 'neutral'}
                    />
                  </div>
                </td>
                <td>{item.meaning}</td>
                <td>
                  <select
                    aria-label={`Status for ${item.title}`}
                    className="select"
                    value={item.status}
                    onChange={(e) =>
                      onUpdateCommitment(item.id, {
                        status: e.target.value as CommitmentStatus,
                      })
                    }
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    aria-label={`Owner for ${item.title}`}
                    className="input"
                    placeholder="Role or name"
                    value={item.owner}
                    onChange={(e) =>
                      onUpdateCommitment(item.id, { owner: e.target.value })
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    aria-label={`Next action for ${item.title}`}
                    className="input"
                    placeholder="Concrete next step"
                    value={item.nextAction}
                    onChange={(e) =>
                      onUpdateCommitment(item.id, { nextAction: e.target.value })
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    aria-label={`Notes for ${item.title}`}
                    className="input"
                    placeholder="Evidence or barrier"
                    value={item.notes}
                    onChange={(e) =>
                      onUpdateCommitment(item.id, { notes: e.target.value })
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h2>Economic case for upstream action: 2050 annual net cost of waste</h2>
            <div className="small muted">
              UNEP &amp; ISWA Global Waste Management Outlook 2024
              <Citation sourceId={3} onNavigateSource={onNavigateSource} /> ·{' '}
              <BasisTag basis="Reported" /> (modelled scenarios in 2020 US$ billion, not forecasts)
            </div>
          </div>
        </div>

        <WasteCostBarChart scenarios={WASTE_COST_SCENARIOS} />

        <p className="small muted mt-2" style={{ marginBottom: 0 }}>
          Moving from business as usual (US$640.3 billion annual cost) to prevention and
          management (US$270.2 billion) or a circular economy (-US$108.5 billion net gain)
          depends directly on upstream Safe by design and Open data commitments.
        </p>
      </div>
    </section>
  );
}
