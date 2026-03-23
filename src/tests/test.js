import { journey } from '../hybrid/journey.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';

export const options = {
  scenarios: {
    hybrid: {
      executor: 'constant-vus',
      vus: 3,
      duration: '30s',
      options: {
        browser: { type: 'chromium' },
      },
    },
  },
  thresholds: {
    api_time: ['p(95)<500'],
    errors: ['rate<0.01'],
  },
};

export default async function () {
  await journey();
}

export function handleSummary(data) {
  return {
    'summary.json': JSON.stringify(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  };
}