import type { BasisType } from '../data/types';

interface BasisTagProps {
  basis: BasisType;
  footnoteId?: string;
}

export function BasisTag({ basis, footnoteId }: BasisTagProps) {
  const isDerived = basis === 'Derived';
  return (
    <span
      className={`basis-marker ${isDerived ? 'basis-marker--derived' : ''}`}
      title={
        isDerived
          ? 'Derived from reported figures'
          : 'Directly reported in primary source'
      }
    >
      {basis}
      {isDerived && footnoteId ? ` (${footnoteId})` : ''}
    </span>
  );
}
