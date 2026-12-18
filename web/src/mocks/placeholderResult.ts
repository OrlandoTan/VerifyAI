import type { VerificationResult } from '../types/results';

/*
  PLACEHOLDER RESULT, used until the backend exists.
  No AI has looked at the uploaded image: this only fills every part of the
  results screens so their layout, headings and keyboard/screen-reader
  behaviour can be tested with any image. The real result will come from the
  backend in the same shape (see src/types/results.ts).
*/
export const placeholderResult: VerificationResult = {
  imageName: '',
  models: [
    { id: 'a', name: 'Model A' },
    { id: 'b', name: 'Model B' },
  ],
  agreement: {
    level: 'medium',
    label: 'Agreement level will appear here',
  },
  conclusion:
    'The overall conclusion will appear here: a short summary of what both models agree on and what needs checking.',
  keyFindings: 'The most important differences between the two models will appear here.',
  findings: [
    {
      id: 'd1',
      kind: 'disagreement',
      title: 'Example disagreement',
      statements: [
        { modelId: 'a', text: 'What Model A said about this point.' },
        { modelId: 'b', text: 'What Model B said about the same point.' },
      ],
      explanation: 'An explanation of the difference and what to check will appear here.',
    },
    {
      id: 'u1',
      kind: 'uncertain',
      title: 'Example uncertain point',
      statements: [
        { modelId: 'a', text: 'What Model A said about this point.' },
        { modelId: 'b', text: 'What Model B said about the same point.' },
      ],
      explanation: 'Why this point cannot be confirmed will appear here.',
    },
    {
      id: 'g1',
      kind: 'agreement',
      title: 'Example agreement',
      statements: [
        { modelId: 'a', text: 'What Model A said about this point.' },
        { modelId: 'b', text: 'What Model B said about the same point.' },
      ],
      explanation: 'Why the two answers match will appear here.',
    },
  ],
  fieldComparison: [
    {
      field: 'Chart type',
      values: [
        { modelId: 'a', value: '(Model A value)' },
        { modelId: 'b', value: '(Model B value)' },
      ],
      status: 'match',
    },
    {
      field: 'Example value',
      values: [
        { modelId: 'a', value: '(Model A value)' },
        { modelId: 'b', value: '(Model B value)' },
      ],
      status: 'mismatch',
    },
    {
      field: 'Chart source',
      values: [
        { modelId: 'a', value: '(Model A value)' },
        { modelId: 'b', value: '(Model B value)' },
      ],
      status: 'uncertain',
    },
  ],
  responses: ['a', 'b'].map((modelId) => ({
    modelId,
    status: 'ok' as const,
    description: `Model ${modelId.toUpperCase()}'s full description of your chart will appear here once the backend is connected.`,
    extracted: {
      chartType: '(Chart type)',
      title: null,
      unit: null,
      categoryLabel: 'Category',
      series: ['Series 1', 'Series 2'],
      rows: [
        { category: 'Category 1', values: [null, null] },
        { category: 'Category 2', values: [null, null] },
      ],
      trends: ['Trends the model describes will appear here.'],
    },
  })),
};
