import { useMemo, useState } from 'react';
import { BasisTag } from '../components/BasisTag';
import { Citation } from '../components/Citation';
import { IndicatorSvgChart } from '../components/SvgCharts';
import { DERIVATION_FOOTNOTES, INDICATORS } from '../data/indicators';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { Indicator, IndicatorTheme } from '../data/types';

type ThemeFilter = 'All' | IndicatorTheme;
type SortColumn = 'name' | 'theme' | 'baseline' | 'latest' | 'projection' | 'basis' | 'source';
type SortDirection = 'asc' | 'desc';

const THEME_FILTERS: ThemeFilter[] = [
  'All',
  'Chemicals',
  'Pollution and health',
  'Waste',
  'E-waste',
  'Equity',
];

interface IndicatorTrackerSectionProps {
  selectedIndicatorId: string | null;
  onSelectIndicatorId: (id: string | null) => void;
  onNavigateSource: (sourceId: number) => void;
}

export function IndicatorTrackerSection({
  selectedIndicatorId,
  onSelectIndicatorId,
  onNavigateSource,
}: IndicatorTrackerSectionProps) {
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>('All');
  const [sortColumn, setSortColumn] = useState<SortColumn>('theme');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const handleSort = (col: SortColumn) => {
    if (sortColumn === col) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(col);
      setSortDirection('asc');
    }
  };

  const filteredAndSorted = useMemo(() => {
    const filtered =
      themeFilter === 'All'
        ? INDICATORS
        : INDICATORS.filter((item) => item.theme === themeFilter);

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortColumn) {
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'theme':
          cmp = a.theme.localeCompare(b.theme) || a.name.localeCompare(b.name);
          break;
        case 'baseline':
          cmp = (a.baselineNumeric ?? -Infinity) - (b.baselineNumeric ?? -Infinity);
          break;
        case 'latest':
          cmp = (a.latestNumeric ?? -Infinity) - (b.latestNumeric ?? -Infinity);
          break;
        case 'projection':
          cmp = (a.projectionNumeric ?? -Infinity) - (b.projectionNumeric ?? -Infinity);
          break;
        case 'basis':
          cmp = a.basis.localeCompare(b.basis);
          break;
        case 'source':
          cmp = a.sourceShort.localeCompare(b.sourceShort);
          break;
      }
      return sortDirection === 'asc' ? cmp : -cmp;
    });
  }, [themeFilter, sortColumn, sortDirection]);

  const selectedIndicator: Indicator | null = useMemo(
    () => INDICATORS.find((item) => item.id === selectedIndicatorId) ?? null,
    [selectedIndicatorId]
  );

  const renderSortArrow = (col: SortColumn) => {
    if (sortColumn !== col) return <span className="muted">↕</span>;
    return <span>{sortDirection === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <section aria-labelledby="indicators-heading">
      <div className="section-header">
        <h1 id="indicators-heading">Indicator tracker</h1>
        <span className="section-meta">{DATA_AS_OF_LABEL}</span>
      </div>

      <div className="controls-row" role="group" aria-label="Filter indicators by theme">
        <span className="small muted" style={{ marginRight: 4 }}>
          Theme:
        </span>
        {THEME_FILTERS.map((theme) => (
          <button
            key={theme}
            type="button"
            className="filter-tab"
            aria-pressed={themeFilter === theme}
            onClick={() => setThemeFilter(theme)}
          >
            {theme}
          </button>
        ))}
      </div>

      <div className={`indicator-split ${selectedIndicator ? 'indicator-split--with-panel' : ''}`}>
        <div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>
                    <button type="button" className="sort-button" onClick={() => handleSort('name')}>
                      Indicator {renderSortArrow('name')}
                    </button>
                  </th>
                  <th>
                    <button type="button" className="sort-button" onClick={() => handleSort('theme')}>
                      Theme {renderSortArrow('theme')}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-button"
                      onClick={() => handleSort('baseline')}
                    >
                      Baseline {renderSortArrow('baseline')}
                    </button>
                  </th>
                  <th>
                    <button type="button" className="sort-button" onClick={() => handleSort('latest')}>
                      Latest {renderSortArrow('latest')}
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      className="sort-button"
                      onClick={() => handleSort('projection')}
                    >
                      Projection {renderSortArrow('projection')}
                    </button>
                  </th>
                  <th>Unit</th>
                  <th>
                    <button type="button" className="sort-button" onClick={() => handleSort('basis')}>
                      Basis {renderSortArrow('basis')}
                    </button>
                  </th>
                  <th>
                    <button type="button" className="sort-button" onClick={() => handleSort('source')}>
                      Source {renderSortArrow('source')}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSorted.map((item) => {
                  const isSelected = selectedIndicator?.id === item.id;
                  return (
                    <tr
                      key={item.id}
                      className={`table-row-clickable ${isSelected ? 'table-row-selected' : ''}`}
                      onClick={() => onSelectIndicatorId(isSelected ? null : item.id)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectIndicatorId(isSelected ? null : item.id);
                        }
                      }}
                    >
                      <td>
                        <strong>{item.name}</strong>
                      </td>
                      <td>{item.theme}</td>
                      <td className="tabular">
                        {item.baselineValue}
                        {item.baselineYear !== '—' ? (
                          <div className="small muted">{item.baselineYear}</div>
                        ) : null}
                      </td>
                      <td className="tabular">
                        {item.latestValue}
                        {item.latestYear !== '—' ? (
                          <div className="small muted">{item.latestYear}</div>
                        ) : null}
                      </td>
                      <td className="tabular">
                        {item.projectionValue}
                        {item.projectionYear !== '—' ? (
                          <div className="small muted">{item.projectionYear}</div>
                        ) : null}
                      </td>
                      <td>{item.unit}</td>
                      <td>
                        <BasisTag basis={item.basis} footnoteId={item.derivationFootnoteId} />
                      </td>
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        {item.sourceShort}
                        <Citation sourceId={item.sourceId} onNavigateSource={onNavigateSource} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="footnotes-box">
            <strong>Derived figure footnotes:</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              {DERIVATION_FOOTNOTES.map((fn) => (
                <li key={fn.id} style={{ marginBottom: 4 }}>
                  <strong>({fn.id})</strong> {fn.text}
                </li>
              ))}
            </ul>
            <p className="small muted mt-1" style={{ marginBottom: 0 }}>
              Click any row to open its chart and full source note.
            </p>
          </div>
        </div>

        {selectedIndicator ? (
          <aside className="detail-panel" aria-label="Selected indicator details">
            <div className="panel-header">
              <div>
                <div className="small muted">{selectedIndicator.theme}</div>
                <h2>{selectedIndicator.name}</h2>
              </div>
              <button
                type="button"
                className="btn btn-small no-print"
                onClick={() => onSelectIndicatorId(null)}
              >
                Close
              </button>
            </div>

            <div className="mb-2">
              <BasisTag
                basis={selectedIndicator.basis}
                footnoteId={selectedIndicator.derivationFootnoteId}
              />{' '}
              <span className="small muted">Unit: {selectedIndicator.unit}</span>
            </div>

            <div className="panel-subtle mb-2">
              <IndicatorSvgChart
                title={selectedIndicator.chartTitle}
                unit={selectedIndicator.chartUnit}
                kind={selectedIndicator.chartKind}
                points={selectedIndicator.chartPoints}
                nonAdditiveNote={selectedIndicator.chartNonAdditiveNote}
              />
            </div>

            {selectedIndicator.derivationNote ? (
              <div className="mb-2 small" style={{ borderLeft: '2px solid #3F5B73', paddingLeft: 10 }}>
                <strong>Derivation note ({selectedIndicator.derivationFootnoteId}):</strong>{' '}
                {selectedIndicator.derivationNote}
              </div>
            ) : null}

            {selectedIndicator.subMetrics && selectedIndicator.subMetrics.length > 0 ? (
              <div className="mb-2">
                <h3 className="mb-1">Related figures</h3>
                <div className="table-wrap">
                  <table>
                    <tbody>
                      {selectedIndicator.subMetrics.map((sub) => (
                        <tr key={sub.label}>
                          <td>
                            {sub.label}
                            {sub.note ? (
                              <div className="small muted">{sub.note}</div>
                            ) : null}
                          </td>
                          <td className="tabular">
                            <strong>{sub.value}</strong>
                            <div>
                              <BasisTag basis={sub.basis} />
                              <Citation
                                sourceId={sub.sourceId}
                                onNavigateSource={onNavigateSource}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            <div>
              <h3 className="mb-1">Source note</h3>
              <p className="small" style={{ marginBottom: 4 }}>
                {selectedIndicator.sourceFullNote}
              </p>
              <p className="small muted" style={{ marginBottom: 0 }}>
                Primary source: {selectedIndicator.sourceShort}
                <Citation
                  sourceId={selectedIndicator.sourceId}
                  onNavigateSource={onNavigateSource}
                />
              </p>
            </div>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
