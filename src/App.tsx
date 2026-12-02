import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { DEFAULT_COMMITMENTS } from './data/commitments';
import { NAV_ROUTES } from './data/routes';
import type {
  CommitmentItem,
  MilestoneUserState,
  ReviewStepDefinition,
  RouteId,
} from './data/types';
import { CaseRecordSection } from './sections/CaseRecordSection';
import { CommitmentsSection } from './sections/CommitmentsSection';
import { IndicatorTrackerSection } from './sections/IndicatorTrackerSection';
import { MilestonesSection } from './sections/MilestonesSection';
import { OverviewSection } from './sections/OverviewSection';
import { ProjectReviewSection } from './sections/ProjectReviewSection';
import { SourcesSection } from './sections/SourcesSection';
import {
  type MilestonesStateMap,
  type ReviewsStore,
  countCompletedReviewSteps,
  createEmptyReview,
  loadCommitments,
  loadMilestonesState,
  loadReviewsStore,
  saveCommitments,
  saveMilestonesState,
  saveReviewsStore,
} from './state/storage';

function parseHashRoute(): { route: RouteId; sourceId: number | null } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { route: 'overview', sourceId: null };
  const [routePart, anchorPart] = raw.split('#');
  const validRoute = NAV_ROUTES.some((r) => r.id === routePart)
    ? (routePart as RouteId)
    : 'overview';
  let sourceId: number | null = null;
  if (anchorPart && anchorPart.startsWith('source-')) {
    const parsed = Number.parseInt(anchorPart.replace('source-', ''), 10);
    if (!Number.isNaN(parsed)) sourceId = parsed;
  }
  return { route: validRoute, sourceId };
}

export function App() {
  const initial = parseHashRoute();
  const [activeRoute, setActiveRoute] = useState<RouteId>(initial.route);
  const [highlightedSourceId, setHighlightedSourceId] = useState<number | null>(
    initial.sourceId
  );
  const [selectedIndicatorId, setSelectedIndicatorId] = useState<string | null>(null);

  const [commitments, setCommitments] = useState<CommitmentItem[]>(() => loadCommitments());
  const [reviewsStore, setReviewsStore] = useState<ReviewsStore>(() => loadReviewsStore());
  const [milestonesState, setMilestonesState] = useState<MilestonesStateMap>(() =>
    loadMilestonesState()
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActiveRoute(parsed.route);
      setHighlightedSourceId(parsed.sourceId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activeRoute === 'sources' && highlightedSourceId !== null) {
      window.setTimeout(() => {
        const el = document.getElementById(`source-${highlightedSourceId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
      }, 40);
    }
  }, [activeRoute, highlightedSourceId]);

  const navigate = (route: RouteId) => {
    setActiveRoute(route);
    setHighlightedSourceId(null);
    window.location.hash = `#/${route}`;
    window.scrollTo(0, 0);
  };

  const navigateToSource = (sourceId: number) => {
    setActiveRoute('sources');
    setHighlightedSourceId(sourceId);
    window.location.hash = `#/sources#source-${sourceId}`;
  };

  const handleSelectHeadlineIndicator = (indicatorId: string) => {
    setSelectedIndicatorId(indicatorId);
    setActiveRoute('indicators');
    window.location.hash = '#/indicators';
    window.scrollTo(0, 0);
  };

  const handleUpdateCommitment = (id: number, patch: Partial<CommitmentItem>) => {
    setCommitments((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c));
      saveCommitments(next);
      return next;
    });
  };

  const handleResetCommitments = () => {
    const fresh = DEFAULT_COMMITMENTS.map((c) => ({ ...c }));
    setCommitments(fresh);
    saveCommitments(fresh);
  };

  const updateReviewsStore = (updater: (prev: ReviewsStore) => ReviewsStore) => {
    setReviewsStore((prev) => {
      const next = updater(prev);
      saveReviewsStore(next);
      return next;
    });
  };

  const activeReview =
    reviewsStore.reviews.find((r) => r.id === reviewsStore.activeReviewId) ??
    reviewsStore.reviews[0];

  const handleSelectReview = (reviewId: string) => {
    updateReviewsStore((prev) => ({ ...prev, activeReviewId: reviewId }));
  };

  const handleCreateReview = (name: string) => {
    const created = createEmptyReview(name);
    updateReviewsStore((prev) => ({
      activeReviewId: created.id,
      reviews: [...prev.reviews, created],
    }));
  };

  const handleDeleteReview = (reviewId: string) => {
    updateReviewsStore((prev) => {
      if (prev.reviews.length <= 1) return prev;
      const remaining = prev.reviews.filter((r) => r.id !== reviewId);
      return {
        activeReviewId:
          prev.activeReviewId === reviewId ? remaining[0].id : prev.activeReviewId,
        reviews: remaining,
      };
    });
  };

  const handleUpdateProjectName = (name: string) => {
    const today = new Date().toISOString().slice(0, 10);
    updateReviewsStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) =>
        r.id === activeReview.id ? { ...r, projectName: name, updatedAt: today } : r
      ),
    }));
  };

  const handleToggleChecklistItem = (
    stepId: ReviewStepDefinition['id'],
    itemId: string
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    updateReviewsStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => {
        if (r.id !== activeReview.id) return r;
        const current = r.steps[stepId].checkedItemIds;
        const exists = current.includes(itemId);
        const nextIds = exists
          ? current.filter((id) => id !== itemId)
          : [...current, itemId];
        return {
          ...r,
          updatedAt: today,
          steps: {
            ...r.steps,
            [stepId]: {
              ...r.steps[stepId],
              checkedItemIds: nextIds,
            },
          },
        };
      }),
    }));
  };

  const handleUpdateStepNotes = (stepId: ReviewStepDefinition['id'], notes: string) => {
    const today = new Date().toISOString().slice(0, 10);
    updateReviewsStore((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => {
        if (r.id !== activeReview.id) return r;
        return {
          ...r,
          updatedAt: today,
          steps: {
            ...r.steps,
            [stepId]: {
              ...r.steps[stepId],
              notes,
            },
          },
        };
      }),
    }));
  };

  const handleUpdateMilestone = (id: string, patch: Partial<MilestoneUserState>) => {
    setMilestonesState((prev) => {
      const next: MilestonesStateMap = {
        ...prev,
        [id]: {
          ...prev[id],
          ...patch,
        },
      };
      saveMilestonesState(next);
      return next;
    });
  };

  const commitmentsAdoptedCount = commitments.filter(
    (c) => c.status === 'Adopted'
  ).length;
  const reviewStepsCompletedCount = countCompletedReviewSteps(activeReview);

  return (
    <Layout activeRoute={activeRoute} onNavigate={navigate}>
      {activeRoute === 'overview' && (
        <OverviewSection
          commitmentsAdoptedCount={commitmentsAdoptedCount}
          reviewStepsCompletedCount={reviewStepsCompletedCount}
          activeProjectName={activeReview.projectName}
          onNavigate={navigate}
          onNavigateSource={navigateToSource}
          onSelectIndicator={handleSelectHeadlineIndicator}
        />
      )}

      {activeRoute === 'indicators' && (
        <IndicatorTrackerSection
          selectedIndicatorId={selectedIndicatorId}
          onSelectIndicatorId={setSelectedIndicatorId}
          onNavigateSource={navigateToSource}
        />
      )}

      {activeRoute === 'milestones' && (
        <MilestonesSection
          milestonesState={milestonesState}
          onUpdateMilestone={handleUpdateMilestone}
          onNavigateSource={navigateToSource}
        />
      )}

      {activeRoute === 'review' && (
        <ProjectReviewSection
          reviews={reviewsStore.reviews}
          activeReview={activeReview}
          onSelectReview={handleSelectReview}
          onCreateReview={handleCreateReview}
          onDeleteReview={handleDeleteReview}
          onUpdateProjectName={handleUpdateProjectName}
          onToggleChecklistItem={handleToggleChecklistItem}
          onUpdateStepNotes={handleUpdateStepNotes}
          onNavigateSource={navigateToSource}
        />
      )}

      {activeRoute === 'commitments' && (
        <CommitmentsSection
          commitments={commitments}
          onUpdateCommitment={handleUpdateCommitment}
          onResetCommitments={handleResetCommitments}
          onNavigateSource={navigateToSource}
        />
      )}

      {activeRoute === 'cases' && (
        <CaseRecordSection onNavigateSource={navigateToSource} />
      )}

      {activeRoute === 'sources' && (
        <SourcesSection highlightedSourceId={highlightedSourceId} />
      )}
    </Layout>
  );
}

export default App;
