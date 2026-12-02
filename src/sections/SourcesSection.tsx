import { DATA_AS_OF_LABEL, SOURCES } from '../data/sources';

interface SourcesSectionProps {
  highlightedSourceId: number | null;
}

export function SourcesSection({ highlightedSourceId }: SourcesSectionProps) {
  return (
    <section aria-labelledby="sources-heading">
      <div className="section-header">
        <h1 id="sources-heading">Sources</h1>
        <span className="section-meta">{DATA_AS_OF_LABEL}</span>
      </div>

      <p className="small muted mb-2">
        Every empirical figure in this tracker carries a superscript reference linking to its
        primary source below. Figures marked as Derived are computed strictly from these reported
        inputs, with formulas documented in the Indicator tracker.
      </p>

      <div className="panel">
        <ol style={{ margin: 0, paddingLeft: 22 }} className="tabular">
          {SOURCES.map((src) => {
            const isHighlighted = highlightedSourceId === src.id;
            return (
              <li
                key={src.id}
                id={`source-${src.id}`}
                className={`source-item ${isHighlighted ? 'source-item--highlight' : ''}`}
              >
                <div style={{ marginBottom: 4 }}>
                  <strong>{src.shortLabel}</strong>
                </div>
                <p className="small" style={{ marginBottom: 4 }}>
                  {src.citation}
                </p>
                <p className="small muted" style={{ marginBottom: src.url ? 4 : 0 }}>
                  {src.scopeNote}
                </p>
                {src.url ? (
                  <div className="small">
                    Reference portal:{' '}
                    <a href={src.url} target="_blank" rel="noreferrer">
                      {src.urlLabel ?? src.url}
                    </a>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
