import { BasisTag } from '../components/BasisTag';
import { Citation } from '../components/Citation';
import {
  CASE_DISPUTE_NOTE,
  CASE_LESSONS,
  CASE_RECORDS,
  MINAMATA_TIMELINE,
} from '../data/cases';
import { DATA_AS_OF_LABEL } from '../data/sources';

interface CaseRecordSectionProps {
  onNavigateSource: (sourceId: number) => void;
}

export function CaseRecordSection({ onNavigateSource }: CaseRecordSectionProps) {
  return (
    <section aria-labelledby="cases-heading">
      <div className="section-header">
        <h1 id="cases-heading">Case record</h1>
        <span className="section-meta">{DATA_AS_OF_LABEL}</span>
      </div>

      <div className="safety-banner" role="note">
        <strong>Record dispute notice:</strong>{' '}
        {CASE_DISPUTE_NOTE.replace(/^Note on records:\s*/i, '')}
      </div>

      {/* Shared 1932-to-2017 timeline for Minamata */}
      <div className="panel">
        <div className="panel-header">
          <h2>Minamata shared timeline (1932–2017)</h2>
          <span className="small muted tabular">
            36 years of discharge · 81 years from first discharge to treaty
            <Citation sourceId={9} onNavigateSource={onNavigateSource} />
          </span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: 90 }}>Year</th>
                <th style={{ width: 230 }}>Milestone</th>
                <th>Recorded detail</th>
                <th style={{ width: 110 }}>Basis</th>
              </tr>
            </thead>
            <tbody>
              {MINAMATA_TIMELINE.map((ev) => (
                <tr key={ev.year}>
                  <td className="tabular">
                    <strong>{ev.year}</strong>
                  </td>
                  <td>{ev.event}</td>
                  <td>
                    {ev.detail}
                    <Citation sourceId={ev.sourceId} onNavigateSource={onNavigateSource} />
                  </td>
                  <td>
                    <BasisTag basis={ev.basis} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Two side-by-side case tables */}
      <div className="cases-grid mb-3">
        {CASE_RECORDS.map((record) => (
          <div key={record.id} className="panel" style={{ marginBottom: 0 }}>
            <div className="panel-header">
              <div>
                <h2>{record.title}</h2>
                <div className="small muted tabular">
                  {record.yearRange} · {record.substance}
                </div>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Recorded figure</th>
                    <th>Basis</th>
                  </tr>
                </thead>
                <tbody>
                  {record.rows.map((row) => (
                    <tr key={row.metric}>
                      <td>{row.metric}</td>
                      <td className="tabular">
                        <strong>{row.value}</strong>
                        <Citation
                          sourceId={row.sourceId}
                          onNavigateSource={onNavigateSource}
                        />
                        {row.note ? (
                          <div className="small muted">{row.note}</div>
                        ) : null}
                      </td>
                      <td>
                        <BasisTag basis={row.basis} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Lessons */}
      <div className="panel">
        <h2 className="mb-2">Engineering ethics lessons</h2>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {CASE_LESSONS.map((lesson) => (
            <li key={lesson} style={{ marginBottom: 6 }}>
              <strong>{lesson}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
