import type { CaseRecord, CaseTimelineEvent } from './types';

export const MINAMATA_TIMELINE: CaseTimelineEvent[] = [
  {
    year: '1932',
    event: 'Discharge begins',
    detail: 'Methylmercury-contaminated wastewater discharge starts into Minamata Bay.',
    basis: 'Reported',
    sourceId: 9,
  },
  {
    year: '1958',
    event: 'Source confirmed',
    detail: 'Link between factory effluent and neurological disease confirmed.',
    basis: 'Reported',
    sourceId: 9,
  },
  {
    year: '1968',
    event: 'Acknowledged and discharge stops',
    detail: 'Official recognition of industrial cause; 36 years after discharge began.',
    basis: 'Reported',
    sourceId: 9,
  },
  {
    year: '2013',
    event: 'Convention adopted',
    detail: 'Minamata Convention on Mercury adopted (81 years from first discharge to treaty).',
    basis: 'Reported',
    sourceId: 9,
  },
  {
    year: '2017',
    event: 'Convention enters into force',
    detail: 'Treaty enters into force; 153 Parties.',
    basis: 'Reported',
    sourceId: 9,
  },
];

export const CASE_RECORDS: CaseRecord[] = [
  {
    id: 'minamata',
    title: 'Minamata',
    yearRange: '1932–2017',
    substance: 'Methylmercury',
    rows: [
      {
        metric: 'Discharge duration',
        value: '36 years (1932–1968)',
        basis: 'Reported',
        sourceId: 9,
      },
      {
        metric: 'Time from first discharge to treaty',
        value: '81 years (1932 to 2013 adoption)',
        basis: 'Reported',
        sourceId: 9,
      },
      {
        metric: 'Certified patients',
        value: 'About 3,000 certified; many unrecognised',
        basis: 'Reported',
        note: 'Casualty counts are disputed.',
        sourceId: 9,
      },
      {
        metric: 'International treaty outcome',
        value: 'Minamata Convention in force 2017 (153 Parties)',
        basis: 'Reported',
        sourceId: 9,
      },
    ],
  },
  {
    id: 'bhopal',
    title: 'Bhopal',
    yearRange: '1984',
    substance: 'Methyl isocyanate (MIC)',
    rows: [
      {
        metric: 'Quantity released',
        value: 'About 40 tonnes methyl isocyanate',
        basis: 'Reported',
        sourceId: 8,
      },
      {
        metric: 'Population exposed',
        value: 'More than 500,000 exposed',
        basis: 'Reported',
        sourceId: 8,
      },
      {
        metric: 'Official deaths',
        value: '3,787 official deaths (2,259 immediate)',
        basis: 'Reported',
        note: 'Casualty counts are disputed.',
        sourceId: 8,
      },
      {
        metric: 'Compensated injuries',
        value: '574,366 injured compensated',
        basis: 'Reported',
        sourceId: 8,
      },
    ],
  },
];

export const CASE_DISPUTE_NOTE =
  'Note on records: Casualty counts for both cases are disputed.';

export const CASE_LESSONS: string[] = [
  'Safety systems and risk disclosure cannot be traded for cost.',
  'Polluters are accountable.',
];
