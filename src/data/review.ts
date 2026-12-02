import type { EthicalPrinciple, ReviewStepDefinition } from './types';

export const REVIEW_PINNED_BANNER =
  'Safety first: public health and the environment stay paramount in every design decision, ahead of cost or schedule.';

export const REVIEW_STEPS: ReviewStepDefinition[] = [
  {
    id: 'identify',
    stepNumber: 1,
    title: 'Identify',
    guidingQuestion: 'Who could be harmed by this chemical or waste?',
    action: 'Hazard identification, lifecycle inventory',
    duty: 'Competence, apply best available science including ISP-CWP assessments',
    items: [
      {
        id: 'id-1',
        label:
          'Compile full chemical and waste inventory across extraction, synthesis, use, and end-of-life.',
      },
      {
        id: 'id-2',
        label:
          'Screen all inputs, intermediates, and by-products against current hazard classifications and ISP-CWP/UNEP evidence.',
      },
      {
        id: 'id-3',
        label:
          'Map exposure pathways for workers, fenceline communities, downstream users, and ecological receptors.',
      },
      {
        id: 'id-4',
        label:
          'Flag substances with confidential identities, mixtures, or missing toxicity data as uncertain hazards.',
      },
    ],
  },
  {
    id: 'assess',
    stepNumber: 2,
    title: 'Assess',
    guidingQuestion: 'Is there a safer way to do this?',
    action: 'Risk assessment, green-chemistry substitution',
    duty: 'Safer substitution and waste minimisation at source',
    items: [
      {
        id: 'as-1',
        label:
          'Evaluate inherently safer process alternatives and green-chemistry substitutions before designing end-of-pipe controls.',
      },
      {
        id: 'as-2',
        label:
          'Quantify worst-case failure scenarios (runaway reaction, containment breach, uncontrolled disposal) without discounting low-probability high-consequence events.',
      },
      {
        id: 'as-3',
        label:
          'Verify whether local waste and recycling infrastructure can safely manage residuals without export to lower-capacity regions.',
      },
    ],
  },
  {
    id: 'consult',
    stepNumber: 3,
    title: 'Consult',
    guidingQuestion: 'Have affected people been heard?',
    action: 'Stakeholder and community engagement',
    duty: 'Right to know for workers and neighbours',
    items: [
      {
        id: 'co-1',
        label:
          'Provide plain-language chemical hazard, emergency, and waste information to plant workers and neighbouring communities.',
      },
      {
        id: 'co-2',
        label:
          'Document concerns raised by workers, maintenance staff, local residents, and downwind or downstream communities.',
      },
      {
        id: 'co-3',
        label:
          'Confirm independent emergency response capability and multilingual warning procedures with local authorities.',
      },
    ],
  },
  {
    id: 'act',
    stepNumber: 4,
    title: 'Act and disclose',
    guidingQuestion: 'Are we honest about the risk that remains?',
    action: 'Controls, monitoring, transparent reporting',
    duty: 'Honest reporting and responsible disclosure through proper channels',
    items: [
      {
        id: 'ac-1',
        label:
          'Verify independent, redundant safety interlocks and confirm they cannot be disabled to meet schedule or budget targets.',
      },
      {
        id: 'ac-2',
        label:
          'Establish continuous emission, effluent, and waste-stream monitoring with public reporting of residual risk.',
      },
      {
        id: 'ac-3',
        label:
          'Record any unresolved safety objections and confirm escalation path through engineering leadership or external regulators.',
      },
      {
        id: 'ac-4',
        label:
          'Publish non-confidential chemical, emission, and waste data in open machine-readable records.',
      },
    ],
  },
];

export const ETHICAL_PRINCIPLES: EthicalPrinciple[] = [
  {
    id: 'pr-safety',
    principle: 'Public safety and health',
    evidence: 'About 9 million premature deaths a year from pollution (1 in 6 deaths worldwide).',
    basis: 'Reported',
    sourceId: 1,
  },
  {
    id: 'pr-stewardship',
    principle: 'Environmental stewardship',
    evidence: '38% of municipal solid waste (810 million tonnes in 2020) is dumped or burned uncontrolled.',
    basis: 'Reported',
    sourceId: 3,
  },
  {
    id: 'pr-honesty',
    principle: 'Honesty and transparency',
    evidence: '50,000+ registered chemicals carry confidential identities, blocking public scrutiny.',
    basis: 'Reported',
    sourceId: 5,
  },
  {
    id: 'pr-justice',
    principle: 'Justice and equity',
    evidence: 'Formal e-waste recycling in 2022 was 42.8% in Europe versus under 1% in Africa.',
    basis: 'Reported',
    sourceId: 4,
  },
];

export const OVERARCHING_RULES: { name: string; description: string }[] = [
  {
    name: 'Precaution',
    description:
      'When scientific evidence indicates plausible severe or irreversible harm from a chemical or waste stream, uncertainty is not a licence to proceed without safeguards.',
  },
  {
    name: 'Accountability',
    description:
      'Engineers and organisations remain answerable for lifecycle consequences, safety system integrity, and full remediation rather than transferring risk onto workers, neighbours, or future generations.',
  },
];
