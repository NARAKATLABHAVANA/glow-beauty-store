(() => {
  const configuredApiBaseUrl = (window.GLOW_API_BASE_URL || '').trim().replace(/\/$/, '');
  const localHostname = !window.location.hostname
    || ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const localApiBaseUrl = `${window.location.protocol === 'https:' ? 'https' : 'http'}://${window.location.hostname || 'localhost'}:8081`;
  const apiBaseUrl = configuredApiBaseUrl || (localHostname ? localApiBaseUrl : '');
  const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS', 'TRACE']);
  let csrfToken = null;
  let csrfTokenRequest = null;

  window.GLOW_AUTH_API_BASE_URL = apiBaseUrl;

  function csrfError(message) {
    const error = new Error(message);
    error.name = 'CsrfTokenError';
    return error;
  }

  async function getCsrfToken() {
    if (csrfToken) return csrfToken;
    if (!csrfTokenRequest) {
      csrfTokenRequest = fetch(`${apiBaseUrl}/api/csrf`, {
        method: 'GET',
        credentials: 'include',
        headers: { Accept: 'application/json' }
      }).then(async response => {
        if (!response.ok) {
          throw csrfError(`Could not obtain a request token (HTTP ${response.status}).`);
        }
        const data = await response.json().catch(() => null);
        if (!data || typeof data.token !== 'string' || data.headerName !== 'X-CSRF-TOKEN') {
          throw csrfError('The API returned an invalid request token.');
        }
        csrfToken = data;
        return data;
      }).catch(error => {
        if (error && error.name === 'CsrfTokenError') throw error;
        throw csrfError('Could not obtain a request token (network or CORS error).');
      }).finally(() => {
        csrfTokenRequest = null;
      });
    }
    return csrfTokenRequest;
  }

  function invalidateCsrfToken() {
    csrfToken = null;
    csrfTokenRequest = null;
  }

  window.GLOW_API = {
    async request(url, options = {}) {
      const requestOptions = { ...options, credentials: 'include' };
      const method = String(options.method || 'GET').toUpperCase();
      if (!safeMethods.has(method)) {
        const token = await getCsrfToken();
        const headers = new Headers(options.headers || {});
        headers.set(token.headerName, token.token);
        requestOptions.headers = headers;
      }
      const response = await fetch(url, requestOptions);
      if (response.status === 403 && !safeMethods.has(method)) {
        invalidateCsrfToken();
      }
      return response;
    },
    invalidateCsrfToken
  };
})();
