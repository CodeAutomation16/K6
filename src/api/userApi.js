import http from 'k6/http';
import { apiTime, errors } from '../utils/metrics.js';

export function getUsers(token) {
  const res = http.get('https://reqres.in/api/users?page=1', {
    headers: { Authorization: `Bearer ${token}` },
  });

  apiTime.add(res.timings.duration);
  errors.add(res.status !== 200);

  return res;
}