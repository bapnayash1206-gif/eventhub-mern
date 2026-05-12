const DEFAULT_ORIGIN = 'http://localhost:5000';
const TOKEN_KEY = 'token';

export function getApiOrigin() {
  return import.meta.env.VITE_API_BASE_URL || DEFAULT_ORIGIN;
}

export function getApiBase() {
  const origin = getApiOrigin().replace(/\/+$/, '');
  return origin.endsWith('/api') ? origin : `${origin}/api`;
}

async function request(url, { method = 'GET', token, body, headers } = {}) {
  const isFormData = body instanceof FormData;
  
  const response = await fetch(url, {
    method,
    headers: {
      // Don't set Content-Type for FormData - browser will set it with boundary
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
    // Don't stringify FormData - send it as-is
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message = data?.message || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

// Low-level helper used by the auth provider and any direct callers.
// Supports passing a fully-qualified URL or a server-root path like `/api/...`.
export async function apiRequest(path, options = {}) {
  const origin = getApiOrigin().replace(/\/+$/, '');
  const normalizedPath =
    origin.endsWith('/api') && path.startsWith('/api/')
      ? path.replace(/^\/api/, '')
      : path;
  const url = path.startsWith('http') ? path : `${origin}${normalizedPath}`;
  return request(url, options);
}

// Axios-like default client for existing pages: api.get('/auth/me') -> GET {base}/auth/me
const api = {
  get: async (path, config = {}) => {
    const token = config.token || localStorage.getItem(TOKEN_KEY);
    let url = `${getApiBase()}${path}`;
    
    // Serialize params if provided
    if (config.params) {
      const searchParams = new URLSearchParams();
      Object.keys(config.params).forEach(key => {
        if (config.params[key] !== undefined && config.params[key] !== null) {
          searchParams.append(key, config.params[key]);
        }
      });
      const queryString = searchParams.toString();
      if (queryString) {
        url += `?${queryString}`;
      }
    }
    
    const data = await request(url, { method: 'GET', token, headers: config.headers });
    return { data };
  },
  post: async (path, body, config = {}) => {
    const token = config.token || localStorage.getItem(TOKEN_KEY);
    const url = `${getApiBase()}${path}`;
    const data = await request(url, { method: 'POST', token, body, headers: config.headers });
    return { data };
  },
  put: async (path, body, config = {}) => {
    const token = config.token || localStorage.getItem(TOKEN_KEY);
    const url = `${getApiBase()}${path}`;
    const data = await request(url, { method: 'PUT', token, body, headers: config.headers });
    return { data };
  },
  delete: async (path, config = {}) => {
    const token = config.token || localStorage.getItem(TOKEN_KEY);
    const url = `${getApiBase()}${path}`;
    const data = await request(url, { method: 'DELETE', token, headers: config.headers });
    return { data };
  },
};

export default api;
