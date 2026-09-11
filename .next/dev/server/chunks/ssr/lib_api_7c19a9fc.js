module.exports = [
"[project]/lib/api.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Secure API Utility Module for Dinajpur Smart City Portal
 */ __turbopack_context__.s([
    "apiCall",
    ()=>apiCall,
    "apiDelete",
    ()=>apiDelete,
    "apiGet",
    ()=>apiGet,
    "apiPost",
    ()=>apiPost,
    "apiPut",
    ()=>apiPut,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getApiBaseUrl",
    ()=>getApiBaseUrl
]);
const getApiBaseUrl = ()=>{
    let url = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!url.endsWith('/api') && !url.includes('/api/')) {
        url = url.replace(/\/+$/, '') + '/api';
    }
    return url.replace(/\/+$/, '');
};
const getAuthToken = ()=>{
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
};
const apiCall = async (endpoint, options = {})=>{
    const baseUrl = getApiBaseUrl();
    const formattedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${baseUrl}${formattedEndpoint}`;
    const isFormData = options.body instanceof FormData;
    const token = getAuthToken();
    const headers = {
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...isFormData ? {} : {
            'Content-Type': 'application/json'
        },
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
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
        }
        const safeResponse = {
            ...response,
            async json () {
                if (!response.ok) {
                    let errorText;
                    try {
                        const cloned = response.clone();
                        errorText = await cloned.text();
                    } catch  {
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
const apiGet = async (endpoint)=>{
    const response = await apiCall(endpoint, {
        method: 'GET'
    });
    return response.json();
};
const apiPost = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'POST',
        body: data instanceof FormData ? data : JSON.stringify(data)
    });
    return response.json();
};
const apiPut = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'PUT',
        body: data instanceof FormData ? data : JSON.stringify(data)
    });
    return response.json();
};
const apiDelete = async (endpoint)=>{
    const response = await apiCall(endpoint, {
        method: 'DELETE'
    });
    return response.json();
};
const __TURBOPACK__default__export__ = {
    getApiBaseUrl,
    apiCall,
    apiGet,
    apiPost,
    apiPut,
    apiDelete
};
}),
];

//# sourceMappingURL=lib_api_7c19a9fc.js.map