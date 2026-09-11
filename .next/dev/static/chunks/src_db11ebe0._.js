(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/common/Card.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const Card = ({ children, className = '' })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bg-white border border-brand-border rounded-lg p-5 text-brand-black transition-all duration-200 hover:border-brand-teal ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/common/Card.jsx",
        lineNumber: 5,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Card;
const __TURBOPACK__default__export__ = Card;
var _c;
__turbopack_context__.k.register(_c, "Card");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/Badge.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Badge",
    ()=>Badge,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const Badge = ({ children, variant = 'teal', className = '' })=>{
    let classes = 'bg-brand-teal text-white border-brand-teal';
    if (variant === 'outline') {
        classes = 'bg-white text-brand-teal border border-brand-teal';
    } else if (variant === 'muted') {
        classes = 'bg-gray-100 text-brand-muted border border-brand-border';
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${classes} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/common/Badge.jsx",
        lineNumber: 12,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Badge;
const __TURBOPACK__default__export__ = Badge;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/Button.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const Button = ({ children, onClick, variant = 'primary', type = 'button', disabled = false, className = '' })=>{
    let variantClasses = '';
    if (disabled) {
        variantClasses = 'bg-brand-border text-brand-muted border-brand-border cursor-not-allowed';
    } else if (variant === 'primary') {
        variantClasses = 'bg-brand-teal text-white border-brand-teal hover:bg-[#0c6b6a] focus:ring-2 focus:ring-brand-teal focus:ring-offset-1';
    } else if (variant === 'secondary') {
        variantClasses = 'bg-white text-brand-black border-brand-border hover:bg-gray-50 focus:ring-2 focus:ring-brand-teal';
    } else if (variant === 'outline') {
        variantClasses = 'bg-white text-brand-teal border-brand-teal hover:bg-gray-50 focus:ring-2 focus:ring-brand-teal';
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: type,
        onClick: onClick,
        disabled: disabled,
        className: `px-5 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 border inline-flex items-center justify-center gap-2 ${variantClasses} ${className}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/common/Button.jsx",
        lineNumber: 24,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Button;
const __TURBOPACK__default__export__ = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/Input.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const Input = ({ label, type = 'text', value, onChange, placeholder = '', error = '', required = false, className = '' })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-1.5 mb-4",
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "text-sm font-semibold text-brand-black",
                children: [
                    label,
                    " ",
                    required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-brand-teal",
                        children: "*"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/Input.jsx",
                        lineNumber: 17,
                        columnNumber: 42
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/Input.jsx",
                lineNumber: 16,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                value: value,
                onChange: onChange,
                placeholder: placeholder,
                required: required,
                className: `px-3.5 py-2.5 rounded-md border border-brand-border bg-white text-brand-black text-sm placeholder:text-brand-muted outline-none focus:border-brand-teal focus:ring-2 focus:ring-brand-teal transition-all duration-200 ${className}`
            }, void 0, false, {
                fileName: "[project]/src/components/common/Input.jsx",
                lineNumber: 20,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs text-brand-muted",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/components/common/Input.jsx",
                lineNumber: 28,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/Input.jsx",
        lineNumber: 14,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Input;
const __TURBOPACK__default__export__ = Input;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/Loader.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Loader",
    ()=>Loader,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
;
const Loader = ({ message = 'Loading Smart City data...' })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center p-12 gap-3 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-10 h-10 border-4 border-brand-border border-t-brand-teal rounded-full animate-spin"
            }, void 0, false, {
                fileName: "[project]/src/components/common/Loader.jsx",
                lineNumber: 6,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm font-medium text-brand-muted",
                children: message
            }, void 0, false, {
                fileName: "[project]/src/components/common/Loader.jsx",
                lineNumber: 7,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/Loader.jsx",
        lineNumber: 5,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Loader;
const __TURBOPACK__default__export__ = Loader;
var _c;
__turbopack_context__.k.register(_c, "Loader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/apiClient.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Enterprise-Grade Secure API Client Architecture
 * Platform: Dinajpur Smart City
 */ // Helper to determine API Base URL securely
__turbopack_context__.s([
    "apiClient",
    ()=>apiClient,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const getBaseUrl = ()=>{
    let url = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    // Ensure base URL has /api suffix if not present
    if (!url.endsWith('/api') && !url.includes('/api/')) {
        url = url.replace(/\/+$/, '') + '/api';
    }
    return url.replace(/\/+$/, '');
};
// Helper to safely retrieve stored authentication token
const getAuthToken = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return localStorage.getItem('token') || localStorage.getItem('accessToken') || sessionStorage.getItem('token') || null;
    } catch  {
        return null;
    }
};
// Helper to handle authentication errors (e.g., token expiration)
const handleAuthError = (status)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (status === 401 || status === 403) {
        try {
            localStorage.removeItem('token');
            localStorage.removeItem('accessToken');
            sessionStorage.removeItem('token');
            // Dispatch event for UI notifications or auth listeners
            window.dispatchEvent(new CustomEvent('app:unauthorized', {
                detail: {
                    status
                }
            }));
        } catch (e) {
            console.warn('[Security] Failed to clear expired credentials', e);
        }
    }
};
// Construct secure request headers
const buildSecureHeaders = (customHeaders = {}, isFormData = false)=>{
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
const formatEndpoint = (endpoint)=>{
    if (!endpoint) return '/';
    const sanitized = String(endpoint).replace(/\.\.\//g, '');
    return sanitized.startsWith('/') ? sanitized : `/${sanitized}`;
};
const apiClient = {
    /**
     * SECURE GET REQUEST
     */ async get (endpoint, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), config.timeout || 15000);
        try {
            const baseUrl = getBaseUrl();
            let url = `${baseUrl}${formatEndpoint(endpoint)}`;
            if (config?.params && Object.keys(config.params).length > 0) {
                const searchParams = new URLSearchParams();
                Object.entries(config.params).forEach(([key, val])=>{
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
            return {
                success: true,
                data: textData
            };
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
     */ async post (endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), config.timeout || 20000);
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
                } catch  {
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
     */ async put (endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), config.timeout || 20000);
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
     */ async patch (endpoint, body, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), config.timeout || 20000);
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
     */ async delete (endpoint, config = {}) {
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), config.timeout || 15000);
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
const __TURBOPACK__default__export__ = apiClient;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_db11ebe0._.js.map