import type { FrameworkDefinition, Milestone } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: 'ms-punta-del-este',
    dateDisplay: '20 June 2025',
    startDate: '2025-06-20',
    endDate: '2025-06-20',
    title: 'Panel established in Punta del Este, Uruguay',
    location: 'Punta del Este, Uruguay',
    summary:
      'Intergovernmental Science-Policy Panel on Chemicals, Waste and Pollution (ISP-CWP) formally established as an independent intergovernmental body.',
    officialUrl: 'https://www.unep.org/isp-cwp',
    officialUrlLabel: 'UNEP ISP-CWP Portal',
    sourceId: 7,
  },
  {
    id: 'ms-geneva-plenary-1',
    dateDisplay: '2 to 6 February 2026',
    startDate: '2026-02-02',
    endDate: '2026-02-06',
    title: 'First plenary session (ISP-CWP 1)',
    location: 'Geneva, Switzerland',
    summary:
      '127 members and 700+ participants convened. Rules of procedure were not agreed and no report was adopted.',
    defaultStatusNote: 'Adjourned without rules of procedure or report',
    isWarningState: true,
    officialUrl: 'https://www.unep.org/isp-cwp',
    officialUrlLabel: 'UNEP ISP-CWP Portal',
    sourceId: 6,
  },
  {
    id: 'ms-bangkok-technical',
    dateDisplay: '1 to 3 October 2026',
    startDate: '2026-10-01',
    endDate: '2026-10-03',
    title: 'Informal technical meeting on draft rules of procedure',
    location: 'Bangkok, Thailand',
    summary:
      'Intersessional informal technical meeting on draft rules of procedure. Date has passed; formal outcome is not yet confirmed in this tracker.',
    requiresOutcomeConfirmation: true,
    isWarningState: true,
    officialUrl: 'https://www.unep.org/isp-cwp',
    officialUrlLabel: 'UNEP ISP-CWP meetings page',
    sourceId: 7,
  },
  {
    id: 'ms-nairobi-resumed',
    dateDisplay: '3 to 7 May 2027',
    startDate: '2027-05-03',
    endDate: '2027-05-07',
    title: 'Resumed first session of the plenary',
    location: 'UNEP headquarters, Nairobi, Kenya',
    summary:
      'Scheduled continuation of the first plenary session at UNEP headquarters to resolve outstanding procedural and operational decisions.',
    officialUrl: 'https://www.unep.org/isp-cwp',
    officialUrlLabel: 'UNEP ISP-CWP Portal',
    sourceId: 7,
  },
];

export const FRAMEWORK_AT_A_GLANCE: FrameworkDefinition[] = [
  {
    term: 'Objective',
    detail: 'Strengthen the science-policy interface on chemicals, waste and pollution.',
    sourceId: 7,
  },
  {
    term: 'Approach',
    detail: 'Assess knowledge, identify policy options, catalyse action.',
    sourceId: 7,
  },
  {
    term: 'Advice style',
    detail: 'Policy-relevant, without being policy prescriptive.',
    sourceId: 7,
  },
  {
    term: 'Sister bodies',
    detail: 'IPCC (climate change), IPBES (biodiversity and ecosystem services).',
    sourceId: 7,
  },
];

export function computeMilestoneStatus(
  milestone: Milestone,
  referenceDate: Date = new Date()
): { label: string; isWarning: boolean } {
  const todayIso = referenceDate.toISOString().slice(0, 10);

  if (todayIso < milestone.startDate) {
    return { label: 'Scheduled', isWarning: false };
  }

  if (todayIso >= milestone.startDate && todayIso <= milestone.endDate) {
    return { label: 'In session', isWarning: false };
  }

  // Date has passed
  if (milestone.requiresOutcomeConfirmation) {
    return { label: 'Date passed, outcome to be confirmed', isWarning: true };
  }

  if (milestone.isWarningState && milestone.defaultStatusNote) {
    return { label: 'Completed (no report adopted)', isWarning: true };
  }

  return { label: 'Completed', isWarning: false };
}
