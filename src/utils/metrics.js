import { Trend, Rate } from 'k6/metrics';

export const apiTime = new Trend('api_time');
export const errors = new Rate('errors');