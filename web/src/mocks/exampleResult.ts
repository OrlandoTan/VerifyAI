import type { VerificationResult } from '../types/results';

/*
  EXAMPLE RESULT, used until the backend exists.
  Written by hand (NOT produced by any AI) for the "US Pedestrian Deaths" chart
  (page 7 of the Reddit graphs document; chart by Brian Potter / IFP, data from
  NHTSA). Values were read by eye from the chart and are approximate.
  It shows how real results will look, including typical model mistakes:
  slightly different readings of the peak and the low point, and one model
  giving a cause that the chart does not show.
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
    'Both models agree that US pedestrian deaths fell from a peak around 1980 to a low around 2009–2010, then rose sharply to about 7,500 in the early 2020s. They differ on the exact year and value of the peak and the low point.',
  keyFindings:
    'The models disagree on the lowest point (Model A: about 4,100 in 2009; Model B: about 4,300 in 2010) and on the peak year (1979 or 1980). Model A also gives a reason for the recent rise that the chart does not show.',
  findings: [
    {
      id: 'd1',
      kind: 'disagreement',
      title: 'The models give a different lowest point',
      statements: [
        { modelId: 'a', text: 'Deaths reached their lowest point, about 4,100, in 2009.' },
        { modelId: 'b', text: 'The lowest point was about 4,300 in 2010.' },
      ],
      explanation:
        'The models read the bottom of the curve differently by one year and about 200 deaths. Check the low point on the original chart.',
    },
    {
      id: 'd2',
      kind: 'disagreement',
      title: 'The models give a different peak year',
      statements: [
        { modelId: 'a', text: 'Deaths peaked at just over 8,000 in 1979.' },
        { modelId: 'b', text: 'The highest value, about 8,000, was in 1980.' },
      ],
      explanation:
        'Both models put the peak at about 8,000, but in different years. The two highest points on the chart are very close.',
    },
    {
      id: 'u1',
      kind: 'uncertain',
      title: 'The reason for the rise after 2009 is not shown',
      statements: [
        {
          modelId: 'a',
          text: 'The rise after 2009 is likely caused by drivers being distracted by smartphones.',
        },
        { modelId: 'b', text: 'The chart does not show why deaths increased.' },
      ],
      explanation:
        'The chart only shows the number of deaths, not their causes. Model A’s reason comes from outside the chart and may be a guess. Treat it as unconfirmed.',
    },
    {
      id: 'g1',
      kind: 'agreement',
      title: 'Both models describe a long decline from about 1980',
      statements: [
        { modelId: 'a', text: 'Deaths fell for about 30 years after the 1979 peak.' },
        { modelId: 'b', text: 'From 1980, pedestrian deaths decreased until around 2010.' },
      ],
      explanation: 'Both models describe the same long downward trend.',
    },
    {
      id: 'g2',
      kind: 'agreement',
      title: 'Both models describe a sharp rise in recent years',
      statements: [
        { modelId: 'a', text: 'Deaths rose quickly to about 7,600 in 2022, then fell slightly.' },
        { modelId: 'b', text: 'By the early 2020s deaths were back near 7,500.' },
      ],
      explanation:
        'Both models describe the same sharp increase, bringing deaths close to the levels of the 1970s.',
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
        { modelId: 'a', value: 'US Pedestrian Deaths' },
        { modelId: 'b', value: 'US Pedestrian Deaths' },
      ],
      status: 'match',
    },
    {
      field: 'Years covered',
      values: [
        { modelId: 'a', value: '1975 to 2023' },
        { modelId: 'b', value: '1975 to 2023' },
      ],
      status: 'match',
    },
    {
      field: 'Highest point',
      values: [
        { modelId: 'a', value: 'About 8,100 (1979)' },
        { modelId: 'b', value: 'About 8,000 (1980)' },
      ],
      status: 'mismatch',
    },
    {
      field: 'Lowest point',
      values: [
        { modelId: 'a', value: 'About 4,100 (2009)' },
        { modelId: 'b', value: 'About 4,300 (2010)' },
      ],
      status: 'mismatch',
    },
    {
      field: 'Data source',
      values: [
        { modelId: 'a', value: 'NHTSA' },
        { modelId: 'b', value: 'NHTSA' },
      ],
      status: 'match',
    },
    {
      field: 'Cause of the recent rise',
      values: [
        { modelId: 'a', value: 'Smartphone distraction' },
        { modelId: 'b', value: 'Not shown on the chart' },
      ],
      status: 'uncertain',
    },
  ],
  responses: [
    {
      modelId: 'a',
      status: 'ok',
      description:
        'This line chart, titled "US Pedestrian Deaths", shows the number of pedestrians killed each year in motor vehicle accidents in the United States from 1975 to 2023. Deaths start at about 7,500 in 1975 and peak at just over 8,000 in 1979. They then fall for about 30 years, reaching their lowest point of about 4,100 in 2009. After 2009 deaths rise sharply, to about 6,000 in 2016 and about 7,600 in 2022, before falling slightly to about 7,300 in 2023. The rise after 2009 is likely caused by drivers being distracted by smartphones. The source is NHTSA.',
      extracted: {
        chartType: 'Line chart',
        title: 'US Pedestrian Deaths',
        unit: null,
        categoryLabel: 'Year',
        series: ['Pedestrian deaths'],
        rows: [
          { category: '1975', values: [7500] },
          { category: '1979', values: [8100] },
          { category: '1985', values: [6800] },
          { category: '1990', values: [6500] },
          { category: '1995', values: [5600] },
          { category: '2000', values: [4800] },
          { category: '2005', values: [4900] },
          { category: '2009', values: [4100] },
          { category: '2015', values: [5500] },
          { category: '2020', values: [6500] },
          { category: '2022', values: [7600] },
          { category: '2023', values: [7300] },
        ],
        trends: [
          'Deaths peak around 1979.',
          'Long decline until 2009.',
          'Sharp rise from 2009 to 2022, then a small fall.',
        ],
      },
    },
    {
      modelId: 'b',
      status: 'ok',
      description:
        'The chart shows annual US pedestrian deaths in motor vehicle accidents between 1975 and 2023. The highest value, about 8,000, was in 1980. From 1980, pedestrian deaths decreased until around 2010, when they reached a low of about 4,300. Since then, deaths have increased steadily, and by the early 2020s they were back near 7,500, similar to the late 1970s. The last value is a little lower than the one before it. The chart does not show why deaths increased. The data comes from NHTSA.',
      extracted: {
        chartType: 'Line chart',
        title: 'US Pedestrian Deaths',
        unit: null,
        categoryLabel: 'Year',
        series: ['Pedestrian deaths'],
        rows: [
          { category: '1975', values: [7500] },
          { category: '1980', values: [8000] },
          { category: '1985', values: [6800] },
          { category: '1990', values: [6400] },
          { category: '1995', values: [5600] },
          { category: '2000', values: [4800] },
          { category: '2005', values: [4900] },
          { category: '2010', values: [4300] },
          { category: '2015', values: [5400] },
          { category: '2020', values: [6500] },
          { category: '2022', values: [7500] },
          { category: '2023', values: [7300] },
        ],
        trends: [
          'Highest value around 1980.',
          'Decrease until about 2010.',
          'Steady increase since 2010, back near late-1970s levels.',
        ],
      },
    },
  ],
};
