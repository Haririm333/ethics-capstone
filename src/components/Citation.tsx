import type { MouseEvent } from 'react';

interface CitationProps {
  sourceId: number;
  onNavigateSource: (sourceId: number) => void;
}

export function Citation({ sourceId, onNavigateSource }: CitationProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateSource(sourceId);
  };

  return (
    <sup>
      <a
        href={`#/sources#source-${sourceId}`}
        className="citation-link"
        title={`Jump to source [${sourceId}]`}
        aria-label={`Source ${sourceId}`}
        onClick={handleClick}
      >
        [{sourceId}]
      </a>
    </sup>
  );
}
