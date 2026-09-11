(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/api.js [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const getApiBaseUrl = ()=>{
    let url = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!url.endsWith('/api') && !url.includes('/api/')) {
        url = url.replace(/\/+$/, '') + '/api';
    }
    return url.replace(/\/+$/, '');
};
const getAuthToken = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return localStorage.getItem('token') || localStorage.getItem('accessToken') || sessionStorage.getItem('token') || null;
    } catch  {
        return null;
    }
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
            if ("TURBOPACK compile-time truthy", 1) {
                localStorage.removeItem('token');
                window.dispatchEvent(new CustomEvent('app:unauthorized', {
                    detail: {
                        status: response.status
                    }
                }));
            }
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=lib_api_4633179a.js.map