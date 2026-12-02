import type { RouteId } from './types';

export interface NavRoute {
  id: RouteId;
  num: string;
  label: string;
}

export const NAV_ROUTES: NavRoute[] = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'indicators', num: '02', label: 'Indicator tracker' },
  { id: 'milestones', num: '03', label: 'ISP-CWP milestone tracker' },
  { id: 'review', num: '04', label: 'Project ethics review' },
  { id: 'commitments', num: '05', label: 'Commitments tracker' },
  { id: 'cases', num: '06', label: 'Case record' },
  { id: 'sources', num: '07', label: 'Sources' },
];
