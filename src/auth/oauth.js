import http from 'k6/http';

let tokenCache = null;

export function getToken(user) {
  if (tokenCache) return tokenCache;

  const res = http.post('https://reqres.in/api/login', {
    email: 'eve.holt@reqres.in',
    password: 'cityslicka',
  });

  const body = JSON.parse(res.body);
  tokenCache = body.token;

  return tokenCache;
}