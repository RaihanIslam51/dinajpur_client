/**
 * Enterprise-Grade Secure API Client Architecture
 * Platform: Dinajpur Smart City
 */

// Helper to determine API Base URL securely
const getBaseUrl = () => {
    let url = process.env.NEXT_PUBLIC_API_URL;

    // Smart production fallback when deployed to Vercel
    if (typeof window !== 'undefined') {
        const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        if (!isLocalhost && (!url || url.includes('localhost'))) {
            url = 'https://dinajpur2.vercel.app';
        }
    }

    if (!url) {
        url = 'http://localhost:5000';
    }

    if (!url.endsWith('/api') && !url.includes('/api/')) {
        url = url.replace(/\/+$/, '') + '/api';
    }
    return url.replace(/\/+$/, '');
};

// Helper to safely retrieve stored authentication token
const getAuthToken = () => {
    if (typeof window === 'undefined') return null;
    try {
        return (
            localStorage.getItem('token') ||
            localStorage.getItem('accessToken') ||
            sessionStorage.getItem('token') ||
            null
        );
    } catch {
        return null;
    }
};

// Helper to handle authentication errors (e.g., token expiration)
const handleAuthError = (status) => {
    if (typeof window === 'undefined') return;
    if (status === 401 || status === 403) {
        try {
            localStorage.removeItem('token');
            localStorage.removeItem('accessToken');
            sessionStorage.removeItem('token');
            // Dispatch event for UI notifications or auth listeners
            window.dispatchEvent(new CustomEvent('app:unauthorized', { detail: { status } }));
        } catch (e) {
            console.warn('[Security] Failed to clear expired credentials', e);
        }
    }
};

// Construct secure request headers
const buildSecureHeaders = (customHeaders = {}, isFormData = false) => {
    const headers = {
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...customHeaders
    };

    if (!isFormData && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
    }

    const token = getAuthToken();
    if (token && !headers['Authorization']) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
};

// Format & sanitize endpoints to prevent path traversal
const formatEndpoint = (endpoint) => {
    if (!endpoint) return '/';
    const sanitized = String(endpoint).replace(/\.\.\//g, '');
    return sanitized.startsWith('/') ? sanitized : `/${sanitized}`;
};

/**
 * Standardized Secure API Client
 */
export const apiClient = {
    /**
     * SECURE GET REQUEST
     */
    async get(endpoint, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout || 15000);

        try {
            const baseUrl = getBaseUrl();
            let url = `${baseUrl}${formatEndpoint(endpoint)}`;

            if (config?.params && Object.keys(config.params).length > 0) {
                const searchParams = new URLSearchParams();
                Object.entries(config.params).forEach(([key, val]) => {
                    if (val !== undefined && val !== null) {
                        searchParams.append(key, String(val));
                    }
                });
                const queryString = searchParams.toString();
                if (queryString) {
                    url += (url.includes('?') ? '&' : '?') + queryString;
                }
            }

            const res = await fetch(url, {
                method: 'GET',
                headers: buildSecureHeaders(config.headers, false),
                signal: config.signal || controller.signal,
                mode: 'cors',
                credentials: config.credentials || 'same-origin',
                cache: config.cache || 'default'
            });

            clearTimeout(timeoutId);

            if (!res.ok) {
                handleAuthError(res.status);
                throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            }

            const contentType = res.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await res.json();
            }
            const textData = await res.text();
            return { success: true, data: textData };
        } catch (err) {
            clearTimeout(timeoutId);
            const isAborted = err.name === 'AbortError';
            console.error(`[Secure API] GET ${endpoint} failed:`, isAborted ? 'Request Timeout' : err.message);
            return {
                success: false,
                data: [],
                message: isAborted ? 'Request timed out. Please check network connectivity.' : err.message
            };
        }
    },

    /**
     * SECURE POST REQUEST
     */
    async post(endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout || 20000);

        try {
            const baseUrl = getBaseUrl();
            const url = `${baseUrl}${formatEndpoint(endpoint)}`;
            const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

            const res = await fetch(url, {
                method: 'POST',
                headers: buildSecureHeaders(config.headers, isFormData),
                body: isFormData ? body : JSON.stringify(body),
                signal: config.signal || controller.signal,
                mode: 'cors',
                credentials: config.credentials || 'same-origin'
            });

            clearTimeout(timeoutId);

            if (!res.ok) {
                handleAuthError(res.status);
                let errMessage = `HTTP ${res.status}: ${res.statusText}`;
                try {
                    const errJson = await res.json();
                    if (errJson?.message) errMessage = errJson.message;
                } catch {
                    // Fallback to HTTP status message
                }
                throw new Error(errMessage);
            }

            return await res.json();
        } catch (err) {
            clearTimeout(timeoutId);
            const isAborted = err.name === 'AbortError';
            console.error(`[Secure API] POST ${endpoint} failed:`, isAborted ? 'Request Timeout' : err.message);
            return {
                success: false,
                message: isAborted ? 'Request timed out.' : err.message
            };
        }
    },

    /**
     * SECURE PUT REQUEST
     */
    async put(endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout || 20000);

        try {
            const baseUrl = getBaseUrl();
            const url = `${baseUrl}${formatEndpoint(endpoint)}`;
            const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

            const res = await fetch(url, {
                method: 'PUT',
                headers: buildSecureHeaders(config.headers, isFormData),
                body: isFormData ? body : JSON.stringify(body),
                signal: config.signal || controller.signal,
                mode: 'cors',
                credentials: config.credentials || 'same-origin'
            });

            clearTimeout(timeoutId);

            if (!res.ok) {
                handleAuthError(res.status);
                throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            }

            return await res.json();
        } catch (err) {
            clearTimeout(timeoutId);
            const isAborted = err.name === 'AbortError';
            console.error(`[Secure API] PUT ${endpoint} failed:`, isAborted ? 'Request Timeout' : err.message);
            return {
                success: false,
                message: isAborted ? 'Request timed out.' : err.message
            };
        }
    },

    /**
     * SECURE PATCH REQUEST
     */
    async patch(endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout || 20000);

        try {
            const baseUrl = getBaseUrl();
            const url = `${baseUrl}${formatEndpoint(endpoint)}`;
            const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

            const res = await fetch(url, {
                method: 'PATCH',
                headers: buildSecureHeaders(config.headers, isFormData),
                body: isFormData ? body : JSON.stringify(body),
                signal: config.signal || controller.signal,
                mode: 'cors',
                credentials: config.credentials || 'same-origin'
            });

            clearTimeout(timeoutId);

            if (!res.ok) {
                handleAuthError(res.status);
                throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            }

            return await res.json();
        } catch (err) {
            clearTimeout(timeoutId);
            const isAborted = err.name === 'AbortError';
            console.error(`[Secure API] PATCH ${endpoint} failed:`, isAborted ? 'Request Timeout' : err.message);
            return {
                success: false,
                message: isAborted ? 'Request timed out.' : err.message
            };
        }
    },

    /**
     * SECURE DELETE REQUEST
     */
    async delete(endpoint, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), config.timeout || 15000);

        try {
            const baseUrl = getBaseUrl();
            const url = `${baseUrl}${formatEndpoint(endpoint)}`;

            const res = await fetch(url, {
                method: 'DELETE',
                headers: buildSecureHeaders(config.headers, false),
                signal: config.signal || controller.signal,
                mode: 'cors',
                credentials: config.credentials || 'same-origin'
            });

            clearTimeout(timeoutId);

            if (!res.ok) {
                handleAuthError(res.status);
                throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            }

            return await res.json();
        } catch (err) {
            clearTimeout(timeoutId);
            const isAborted = err.name === 'AbortError';
            console.error(`[Secure API] DELETE ${endpoint} failed:`, isAborted ? 'Request Timeout' : err.message);
            return {
                success: false,
                message: isAborted ? 'Request timed out.' : err.message
            };
        }
    }
};

export default apiClient;
