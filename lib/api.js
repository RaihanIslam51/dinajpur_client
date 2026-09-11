/**
 * Secure API Utility Module for Dinajpur Smart City Portal
 */

export const getApiBaseUrl = () => {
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

/**
 * Generic API call function with security headers & timeout handling
 */
export const apiCall = async (endpoint, options = {}) => {
    const baseUrl = getApiBaseUrl();
    const formattedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${baseUrl}${formattedEndpoint}`;

    const isFormData = options.body instanceof FormData;
    const token = getAuthToken();

    const headers = {
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...options.headers
    };

    if (token && !headers['Authorization']) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const defaultOptions = {
        headers,
        signal: options.signal || AbortSignal.timeout(15000),
        mode: 'cors',
        credentials: 'same-origin',
        cache: 'default',
        ...options
    };

    try {
        const response = await fetch(url, defaultOptions);
        
        if (response.status === 401 || response.status === 403) {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                window.dispatchEvent(new CustomEvent('app:unauthorized', { detail: { status: response.status } }));
            }
        }

        const safeResponse = {
            ...response,
            async json() {
                if (!response.ok) {
                    let errorText;
                    try {
                        const cloned = response.clone();
                        errorText = await cloned.text();
                    } catch {
                        errorText = 'Could not read error response';
                    }
                    console.error('[API Error]', response.status, response.statusText);
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const contentType = response.headers.get('content-type');
                if (!contentType || !contentType.includes('application/json')) {
                    throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                }
                
                return response.json();
            }
        };
        
        return safeResponse;
    } catch (error) {
        console.error('[API Fetch Error]:', error.message);
        throw error;
    }
};

export const apiGet = async (endpoint) => {
    const response = await apiCall(endpoint, { method: 'GET' });
    return response.json();
};

export const apiPost = async (endpoint, data) => {
    const response = await apiCall(endpoint, {
        method: 'POST',
        body: data instanceof FormData ? data : JSON.stringify(data),
    });
    return response.json();
};

export const apiPut = async (endpoint, data) => {
    const response = await apiCall(endpoint, {
        method: 'PUT',
        body: data instanceof FormData ? data : JSON.stringify(data),
    });
    return response.json();
};

export const apiDelete = async (endpoint) => {
    const response = await apiCall(endpoint, { method: 'DELETE' });
    return response.json();
};

export default {
    getApiBaseUrl,
    apiCall,
    apiGet,
    apiPost,
    apiPut,
    apiDelete
};