export type RouteId =
  | 'overview'
  | 'indicators'
  | 'milestones'
  | 'review'
  | 'commitments'
  | 'cases'
  | 'sources';

export type BasisType = 'Reported' | 'Derived';

export type IndicatorTheme =
  | 'Chemicals'
  | 'Pollution and health'
  | 'Waste'
  | 'E-waste'
  | 'Equity';

export interface DataPoint {
  label: string;
  value: number;
  displayValue: string;
  basis: BasisType;
  note?: string;
}

export interface SubMetric {
  label: string;
  value: string;
  basis: BasisType;
  sourceId: number;
  note?: string;
}

export interface Indicator {
  id: string;
  name: string;
  theme: IndicatorTheme;
  baselineValue: string;
  baselineYear: string;
  baselineNumeric: number | null;
  latestValue: string;
  latestYear: string;
  latestNumeric: number | null;
  projectionValue: string;
  projectionYear: string;
  projectionNumeric: number | null;
  unit: string;
  basis: BasisType;
  derivationFootnoteId?: string;
  derivationNote?: string;
  sourceId: number;
  sourceShort: string;
  sourceFullNote: string;
  chartKind: 'series' | 'comparison';
  chartTitle: string;
  chartUnit: string;
  chartNonAdditiveNote?: string;
  chartPoints: DataPoint[];
  subMetrics?: SubMetric[];
}

export interface HeadlineIndicator {
  id: string;
  indicatorId: string;
  name: string;
  latestValue: string;
  year: string;
  basis: BasisType;
  basisNote?: string;
  sourceShort: string;
  sourceId: number;
}

export type MilestoneManualStatus =
  | 'auto'
  | 'Completed'
  | 'In session'
  | 'Scheduled'
  | 'Date passed, outcome to be confirmed'
  | 'Adjourned without report';

export interface Milestone {
  id: string;
  dateDisplay: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  title: string;
  location: string;
  summary: string;
  requiresOutcomeConfirmation?: boolean;
  defaultStatusNote?: string;
  isWarningState?: boolean;
  officialUrl: string;
  officialUrlLabel: string;
  sourceId: number;
}

export interface MilestoneUserState {
  manualStatus: MilestoneManualStatus;
  lastVerified: string;
  customSourceUrl: string;
}

export interface FrameworkDefinition {
  term: string;
  detail: string;
  sourceId?: number;
}

export interface ReviewChecklistItem {
  id: string;
  label: string;
}

export interface ReviewStepDefinition {
  id: 'identify' | 'assess' | 'consult' | 'act';
  stepNumber: number;
  title: string;
  guidingQuestion: string;
  action: string;
  duty: string;
  items: ReviewChecklistItem[];
}

export interface ReviewStepResponse {
  checkedItemIds: string[];
  notes: string;
}

export interface SavedProjectReview {
  id: string;
  projectName: string;
  updatedAt: string;
  steps: Record<ReviewStepDefinition['id'], ReviewStepResponse>;
}

export interface EthicalPrinciple {
  id: string;
  principle: string;
  evidence: string;
  basis: BasisType;
  sourceId: number;
}

export type CommitmentStatus = 'Not started' | 'In progress' | 'Adopted';

export interface CommitmentItem {
  id: number;
  title: string;
  meaning: string;
  status: CommitmentStatus;
  owner: string;
  nextAction: string;
  notes: string;
}

export interface WasteScenarioCost {
  id: string;
  label: string;
  shortLabel: string;
  value: number;
  displayValue: string;
  note: string;
  isWarning?: boolean;
}

export interface CaseTimelineEvent {
  year: string;
  event: string;
  detail: string;
  basis: BasisType;
  sourceId: number;
}

export interface CaseMetricRow {
  metric: string;
  value: string;
  basis: BasisType;
  note?: string;
  sourceId: number;
}

export interface CaseRecord {
  id: 'minamata' | 'bhopal';
  title: string;
  yearRange: string;
  substance: string;
  rows: CaseMetricRow[];
}

export interface SourceRef {
  id: number;
  shortLabel: string;
  citation: string;
  scopeNote: string;
  url?: string;
  urlLabel?: string;
}
