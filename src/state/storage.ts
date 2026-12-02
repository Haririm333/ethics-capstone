import { DEFAULT_COMMITMENTS } from '../data/commitments';
import { MILESTONES } from '../data/milestones';
import { REVIEW_STEPS } from '../data/review';
import type {
  CommitmentItem,
  MilestoneUserState,
  ReviewStepDefinition,
  SavedProjectReview,
} from '../data/types';

const COMMITMENTS_KEY = 'cwp_ethics_commitments_v1';
const REVIEWS_KEY = 'cwp_ethics_reviews_v1';
const MILESTONES_KEY = 'cwp_ethics_milestones_v1';

export interface ReviewsStore {
  activeReviewId: string;
  reviews: SavedProjectReview[];
}

export function createEmptyReview(projectName = 'Capstone project review'): SavedProjectReview {
  const id = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    projectName,
    updatedAt: new Date().toISOString().slice(0, 10),
    steps: {
      identify: { checkedItemIds: [], notes: '' },
      assess: { checkedItemIds: [], notes: '' },
      consult: { checkedItemIds: [], notes: '' },
      act: { checkedItemIds: [], notes: '' },
    },
  };
}

export function isReviewStepCompleted(
  review: SavedProjectReview,
  step: ReviewStepDefinition
): boolean {
  const checked = review.steps[step.id]?.checkedItemIds ?? [];
  return step.items.every((item) => checked.includes(item.id));
}

export function countCompletedReviewSteps(review: SavedProjectReview): number {
  return REVIEW_STEPS.filter((step) => isReviewStepCompleted(review, step)).length;
}

export function loadCommitments(): CommitmentItem[] {
  try {
    const raw = window.localStorage.getItem(COMMITMENTS_KEY);
    if (!raw) return DEFAULT_COMMITMENTS;
    const parsed = JSON.parse(raw) as CommitmentItem[];
    if (!Array.isArray(parsed) || parsed.length !== DEFAULT_COMMITMENTS.length) {
      return DEFAULT_COMMITMENTS;
    }
    return DEFAULT_COMMITMENTS.map((def) => {
      const saved = parsed.find((item) => item.id === def.id);
      if (!saved) return def;
      return {
        ...def,
        status:
          saved.status === 'Not started' ||
          saved.status === 'In progress' ||
          saved.status === 'Adopted'
            ? saved.status
            : def.status,
        owner: typeof saved.owner === 'string' ? saved.owner : '',
        nextAction: typeof saved.nextAction === 'string' ? saved.nextAction : '',
        notes: typeof saved.notes === 'string' ? saved.notes : '',
      };
    });
  } catch {
    return DEFAULT_COMMITMENTS;
  }
}

export function saveCommitments(commitments: CommitmentItem[]): void {
  try {
    window.localStorage.setItem(COMMITMENTS_KEY, JSON.stringify(commitments));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadReviewsStore(): ReviewsStore {
  try {
    const raw = window.localStorage.getItem(REVIEWS_KEY);
    if (!raw) {
      const initial = createEmptyReview('Capstone project review');
      return { activeReviewId: initial.id, reviews: [initial] };
    }
    const parsed = JSON.parse(raw) as ReviewsStore;
    if (!parsed || !Array.isArray(parsed.reviews) || parsed.reviews.length === 0) {
      const initial = createEmptyReview('Capstone project review');
      return { activeReviewId: initial.id, reviews: [initial] };
    }
    const validActive = parsed.reviews.some((r) => r.id === parsed.activeReviewId)
      ? parsed.activeReviewId
      : parsed.reviews[0].id;
    return {
      activeReviewId: validActive,
      reviews: parsed.reviews,
    };
  } catch {
    const initial = createEmptyReview('Capstone project review');
    return { activeReviewId: initial.id, reviews: [initial] };
  }
}

export function saveReviewsStore(store: ReviewsStore): void {
  try {
    window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export type MilestonesStateMap = Record<string, MilestoneUserState>;

export function getDefaultMilestonesState(): MilestonesStateMap {
  const map: MilestonesStateMap = {};
  for (const ms of MILESTONES) {
    map[ms.id] = {
      manualStatus: 'auto',
      lastVerified: ms.id === 'ms-bangkok-technical' ? '' : '2026-12-02',
      customSourceUrl: ms.officialUrl,
    };
  }
  return map;
}

export function loadMilestonesState(): MilestonesStateMap {
  const defaults = getDefaultMilestonesState();
  try {
    const raw = window.localStorage.getItem(MILESTONES_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as MilestonesStateMap;
    if (!parsed || typeof parsed !== 'object') return defaults;
    const merged: MilestonesStateMap = { ...defaults };
    for (const ms of MILESTONES) {
      const entry = parsed[ms.id];
      if (entry && typeof entry === 'object') {
        merged[ms.id] = {
          manualStatus: entry.manualStatus ?? defaults[ms.id].manualStatus,
          lastVerified:
            typeof entry.lastVerified === 'string'
              ? entry.lastVerified
              : defaults[ms.id].lastVerified,
          customSourceUrl:
            typeof entry.customSourceUrl === 'string'
              ? entry.customSourceUrl
              : defaults[ms.id].customSourceUrl,
        };
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveMilestonesState(state: MilestonesStateMap): void {
  try {
    window.localStorage.setItem(MILESTONES_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
