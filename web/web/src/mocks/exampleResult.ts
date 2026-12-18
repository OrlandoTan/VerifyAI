import type { VerificationResult } from '../types/results';

/*
  EXAMPLE RESULT, used until the backend exists.
  A realistic, made-up result about a fictional chart (renewable electricity
  use in Norland and Estovia, from the Figma prototype). It shows how real
  results will look. It is NOT about the uploaded image.
*/
export const exampleResult: VerificationResult = {
  imageName: '',
  models: [
    { id: 'a', name: 'Model A' },
    { id: 'b', name: 'Model B' },
  ],
  agreement: {
    level: 'high',
    label: 'High agreement between models',
  },
  conclusion:
    'Both models agree that renewable electricity use increased in Norland and Estovia between 2019 and 2023, and that Norland was higher in every year.',
  keyFindings:
    'The main difference is Estovia in 2021: Model A reports a fall to 31%, while Model B reports no change at 33%. The models also differ by one point on Norland in 2023.',
  findings: [
    {
      id: 'd1',
      kind: 'disagreement',
      title: 'The models describe Estovia in 2021 differently',
      statements: [
        { modelId: 'a', text: 'Estovia fell by about 2 percentage points in 2021.' },
        { modelId: 'b', text: 'Estovia stayed about level between 2020 and 2021.' },
      ],
      explanation:
        'Model A sees a small fall; Model B treats the change as too small to mention. Check this point on the original chart.',
    },
    {
      id: 'd2',
      kind: 'disagreement',
      title: 'The models report different values for Norland in 2023',
      statements: [
        { modelId: 'a', text: 'Norland reached 55% in 2023.' },
        { modelId: 'b', text: 'Norland ended at about 54% in 2023.' },
      ],
      explanation: 'The models read the last point differently by one percentage point.',
    },
    {
      id: 'u1',
      kind: 'uncertain',
      title: 'The source of the chart cannot be checked',
      statements: [
        { modelId: 'a', text: 'The chart may come from a national energy report.' },
        { modelId: 'b', text: 'No source is shown on the chart.' },
      ],
      explanation:
        'The image does not show a source, so Model A’s suggestion may be a guess. Treat it as unconfirmed.',
    },
    {
      id: 'g1',
      kind: 'agreement',
      title: 'Both models describe a steady rise for Norland',
      statements: [
        { modelId: 'a', text: 'Norland increased every year from 2019 to 2023.' },
        { modelId: 'b', text: 'The Norland line rises steadily across all five years.' },
      ],
      explanation: 'Both models describe the same continuous upward trend.',
    },
    {
      id: 'g2',
      kind: 'agreement',
      title: 'Both models place Norland above Estovia',
      statements: [
        { modelId: 'a', text: 'Norland stayed above Estovia throughout the period.' },
        { modelId: 'b', text: 'Norland has the higher value in every year shown.' },
      ],
      explanation: 'Both models rank the two countries the same way in every year.',
    },
  ],
  fieldComparison: [
    {
      field: 'Chart type',
      values: [
        { modelId: 'a', value: 'Line chart' },
        { modelId: 'b', value: 'Line chart' },
      ],
      status: 'match',
    },
    {
      field: 'Chart title',
      values: [
        { modelId: 'a', value: 'Renewable electricity use (%)' },
        { modelId: 'b', value: 'Renewable electricity use (%)' },
      ],
      status: 'match',
    },
    {
      field: 'Estovia, 2021',
      values: [
        { modelId: 'a', value: '31%' },
        { modelId: 'b', value: '33%' },
      ],
      status: 'mismatch',
    },
    {
      field: 'Norland, 2023',
      values: [
        { modelId: 'a', value: '55%' },
        { modelId: 'b', value: '54%' },
      ],
      status: 'mismatch',
    },
    {
      field: 'Chart source',
      values: [
        { modelId: 'a', value: 'Possibly a national energy report' },
        { modelId: 'b', value: 'Not shown' },
      ],
      status: 'uncertain',
    },
  ],
  responses: [
    {
      modelId: 'a',
      status: 'ok',
      description:
        'The line chart compares the percentage of electricity generated from renewable sources in Norland and Estovia from 2019 to 2023. Norland rises steadily from 32% in 2019 to 55% in 2023. Estovia starts at 28%, rises to 33% in 2020, dips slightly to 31% in 2021, then climbs to 41% by 2023. Norland remains higher throughout, and the gap between the countries widens slightly.',
      extracted: {
        chartType: 'Line chart',
        title: 'Renewable electricity use (%)',
        unit: '%',
        categoryLabel: 'Year',
        series: ['Norland', 'Estovia'],
        rows: [
          { category: '2019', values: [32, 28] },
          { category: '2020', values: [37, 33] },
          { category: '2021', values: [42, 31] },
          { category: '2022', values: [48, 36] },
          { category: '2023', values: [55, 41] },
        ],
        trends: [
          'Norland increases every year.',
          'Estovia increases overall, with a small fall in 2021.',
        ],
      },
    },
    {
      modelId: 'b',
      status: 'ok',
      description:
        'This graph shows renewable electricity use in two countries over five years. Both countries show an overall increase. Norland grows without interruption, from roughly 32% to 54%. Estovia increases from about 28% to 41%, staying nearly flat between 2020 and 2021 before rising again. Norland has the larger share in every year displayed.',
      extracted: {
        chartType: 'Line chart',
        title: 'Renewable electricity use (%)',
        unit: '%',
        categoryLabel: 'Year',
        series: ['Norland', 'Estovia'],
        rows: [
          { category: '2019', values: [32, 28] },
          { category: '2020', values: [37, 33] },
          { category: '2021', values: [42, 33] },
          { category: '2022', values: [48, 36] },
          { category: '2023', values: [54, 41] },
        ],
        trends: [
          'Both countries increase overall.',
          'Norland rises steadily; Estovia is about flat from 2020 to 2021.',
        ],
      },
    },
  ],
};
