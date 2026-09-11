(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/cache.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Cache utility for data prefetching and storage
// Import professional cache manager
__turbopack_context__.s([
    "clearAllCache",
    ()=>clearAllCache,
    "dataCache",
    ()=>dataCache,
    "fetchWithCache",
    ()=>fetchWithCache,
    "getCacheStats",
    ()=>getCacheStats,
    "prefetchAppData",
    ()=>prefetchAppData,
    "preloadResources",
    ()=>preloadResources,
    "registerServiceWorker",
    ()=>registerServiceWorker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cacheManager.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dataLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/dataLoader.js [app-client] (ecmascript)");
;
class DataCache {
    constructor(){
        this.cache = new Map();
        this.expiryTimes = new Map();
        this.DEFAULT_TTL = Infinity; // Unlimited cache time by default
    }
    set(key, data, ttl = this.DEFAULT_TTL) {
        this.cache.set(key, data);
        // If TTL is Infinity, set expiry to a far future date (100 years from now)
        const expiryTime = ttl === Infinity ? Date.now() + 100 * 365 * 24 * 60 * 60 * 1000 : Date.now() + ttl;
        this.expiryTimes.set(key, expiryTime);
        // Store in localStorage for persistence
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                localStorage.setItem(`cache_${key}`, JSON.stringify({
                    data,
                    expiry: expiryTime,
                    unlimited: ttl === Infinity
                }));
            } catch (e) {
                console.warn('Failed to cache data in localStorage:', e);
            }
        }
    }
    get(key) {
        // Check memory cache first
        if (this.cache.has(key)) {
            const expiry = this.expiryTimes.get(key);
            if (expiry && Date.now() < expiry) {
                return this.cache.get(key);
            } else {
                this.delete(key);
            }
        }
        // Check localStorage
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                const cached = localStorage.getItem(`cache_${key}`);
                if (cached) {
                    const { data, expiry } = JSON.parse(cached);
                    if (Date.now() < expiry) {
                        this.cache.set(key, data);
                        this.expiryTimes.set(key, expiry);
                        return data;
                    } else {
                        localStorage.removeItem(`cache_${key}`);
                    }
                }
            } catch (e) {
                console.warn('Failed to retrieve cached data:', e);
            }
        }
        return null;
    }
    delete(key) {
        this.cache.delete(key);
        this.expiryTimes.delete(key);
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.removeItem(`cache_${key}`);
        }
    }
    clear() {
        this.cache.clear();
        this.expiryTimes.clear();
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith('cache_')) {
                    localStorage.removeItem(key);
                }
            });
        }
    }
    has(key) {
        return this.get(key) !== null;
    }
}
const dataCache = new DataCache();
;
;
async function fetchWithCache(url, options = {}) {
    // Don't cache if no-store is specified
    if (options.cache === 'no-store') {
        try {
            const response = await fetch(url, {
                method: 'GET',
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Response not OK:', response.status, response.statusText, errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Expected JSON but got:', contentType, text.substring(0, 100));
                throw new Error('Response is not JSON');
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error details:', {
                url,
                message: error.message,
                stack: error.stack
            });
            return null;
        }
    }
    const cacheKey = `api_${url}`;
    const cached = dataCache.get(cacheKey);
    if (cached && !options.forceRefresh) {
        console.log('Returning cached data for:', url);
        return cached;
    }
    try {
        console.log('Fetching from:', url);
        // Check if we're in a browser environment
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const fetchOptions = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            // Extended timeout for slow connections (60 seconds)
            signal: AbortSignal.timeout(60000),
            mode: 'cors',
            credentials: 'omit',
            ...options
        };
        // Add cache busting when forceRefresh is true
        if (options.forceRefresh) {
            fetchOptions.cache = 'no-store';
            fetchOptions.headers['Cache-Control'] = 'no-cache';
        } else {
            // For mobile, use default cache to improve performance
            fetchOptions.cache = 'default';
        }
        const response = await fetch(url, fetchOptions);
        console.log('Response status:', response.status, 'from:', url);
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response not OK:', response.status, response.statusText, errorText);
            // Return cached data for non-critical errors (500, 503, etc.)
            if (cached && response.status >= 500) {
                console.log('Server error, using cached data');
                return cached;
            }
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            const text = await response.text();
            console.error('Expected JSON but got:', contentType, text.substring(0, 100));
            // Return cached data if response is not JSON
            if (cached) {
                console.log('Invalid response format, using cached data');
                return cached;
            }
            throw new Error('Response is not JSON');
        }
        const data = await response.json();
        // Cache successful responses with unlimited time by default
        const ttl = options.cacheTTL !== undefined ? options.cacheTTL : Infinity;
        dataCache.set(cacheKey, data, ttl);
        return data;
    } catch (error) {
        // Check if it's a timeout error
        if (error.name === 'AbortError' || error.name === 'TimeoutError') {
            console.warn('⏱️ Request timeout:', url);
        } else if (error.message.includes('fetch') || error.name === 'TypeError') {
            console.warn('🌐 Network error for:', url, '- using cached data if available');
        } else {
            console.warn('⚠️ Fetch error:', url, error.message);
        }
        // Return cached data if available, even if expired
        if (cached) {
            console.log('📦 Using cached data for:', url);
            return cached;
        }
        console.log('💾 No cached data available for:', url);
        return null;
    }
}
async function prefetchAppData() {
    const baseURL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
    console.log('🚀 Starting comprehensive data prefetch from:', baseURL);
    // Prefetch and cache ALL data with unlimited cache time
    const endpoints = [
        // Core data
        {
            url: `${baseURL}/api/categories`,
            key: 'categories',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/banners`,
            key: 'banners',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/featured`,
            key: 'featured',
            cacheTTL: Infinity
        },
        // All category entries (unified endpoint)
        {
            url: `${baseURL}/api/categories/entries/all?status=active`,
            key: 'all-entries',
            cacheTTL: Infinity
        },
        // All service-specific endpoints
        {
            url: `${baseURL}/api/hospitals`,
            key: 'hospitals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/hotels`,
            key: 'hotels',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/restaurants`,
            key: 'restaurants',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/bus-services`,
            key: 'bus-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/train-services`,
            key: 'train-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/blood-services`,
            key: 'blood-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/courier-services`,
            key: 'courier-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/fire-services`,
            key: 'fire-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/police-stations`,
            key: 'police-stations',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/diagnostic-centers`,
            key: 'diagnostic-centers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/teachers`,
            key: 'teachers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/jobs`,
            key: 'jobs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/properties`,
            key: 'properties',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/house-rentals`,
            key: 'house-rentals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/market-rates`,
            key: 'market-rates',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/tourist-places`,
            key: 'tourist-places',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/entrepreneurs`,
            key: 'entrepreneurs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/municipal-services`,
            key: 'municipal-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/electricity-offices`,
            key: 'electricity-offices',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/api/products`,
            key: 'products',
            cacheTTL: Infinity
        }
    ];
    const prefetchPromises = endpoints.map(async ({ url, key, cacheTTL })=>{
        try {
            console.log(`📥 Prefetching ${key}...`);
            // Use fetchWithCache to store data for later use
            const data = await fetchWithCache(url, {
                cacheTTL
            });
            if (data && data.success) {
                console.log(`✅ Prefetched and cached ${key}:`, data.data?.length || 0, 'items');
                return {
                    key,
                    success: true,
                    count: data.data?.length || 0
                };
            } else if (data) {
                console.log(`⚠️ Prefetched ${key} but no success flag`);
                return {
                    key,
                    success: true,
                    count: 0
                };
            } else {
                console.log(`⚠️ Prefetched ${key} but no data`);
                return {
                    key,
                    success: false
                };
            }
        } catch (error) {
            console.warn(`❌ Failed to prefetch ${key}:`, error.message);
            return {
                key,
                success: false,
                error: error.message
            };
        }
    });
    const results = await Promise.allSettled(prefetchPromises);
    const successCount = results.filter((r)=>r.status === 'fulfilled' && r.value?.success).length;
    console.log(`📦 Data prefetch completed: ${successCount}/${endpoints.length} successful`);
    // Log cache status
    if ("TURBOPACK compile-time truthy", 1) {
        const cacheKeys = Object.keys(localStorage).filter((k)=>k.startsWith('cache_'));
        console.log(`💾 Browser cache status: ${cacheKeys.length} items stored`);
        // Calculate total cache size
        let totalSize = 0;
        cacheKeys.forEach((key)=>{
            const value = localStorage.getItem(key);
            if (value) totalSize += value.length;
        });
        console.log(`📊 Total cache size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
    }
    return results;
}
function preloadResources() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    // Preload images
    const criticalImages = [
        '/logo1.png',
        '/doctor/physician.png',
        '/wedding/banner.png',
        '/mistri/electrician.png'
    ];
    criticalImages.forEach((src)=>{
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}
function registerServiceWorker() {
    if (("TURBOPACK compile-time value", "object") !== 'undefined' && 'serviceWorker' in navigator) {
        window.addEventListener('load', ()=>{
            navigator.serviceWorker.register('/sw.js').then(()=>{
                console.log('✅ ServiceWorker registration successful');
            }, (err)=>{
                console.log('❌ ServiceWorker registration failed: ', err);
            });
        });
    }
}
function getCacheStats() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const stats = {
        totalItems: 0,
        totalSize: 0,
        items: []
    };
    const keys = Object.keys(localStorage).filter((k)=>k.startsWith('cache_'));
    stats.totalItems = keys.length;
    keys.forEach((key)=>{
        const value = localStorage.getItem(key);
        if (value) {
            stats.totalSize += value.length;
            try {
                const parsed = JSON.parse(value);
                const cacheKey = key.replace('cache_api_', '');
                stats.items.push({
                    key: cacheKey,
                    size: value.length,
                    expiry: new Date(parsed.expiry).toLocaleString(),
                    expired: Date.now() > parsed.expiry
                });
            } catch (e) {
            // Ignore parse errors
            }
        }
    });
    return stats;
}
function clearAllCache() {
    dataCache.clear();
    console.log('🗑️ All cache cleared');
}
// Make cache utilities available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.cacheUtils = {
        getStats: getCacheStats,
        clearCache: clearAllCache,
        viewCache: ()=>{
            const stats = getCacheStats();
            console.table(stats?.items || []);
            return stats;
        }
    };
    console.log('💡 Cache utilities available: window.cacheUtils.getStats(), window.cacheUtils.clearCache(), window.cacheUtils.viewCache()');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/HomeMain/Banner/Banner.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const Banner = ()=>{
    _s();
    const [currentSlide, setCurrentSlide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [bannerData, setBannerData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true); // Start with loading true
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Fetch banners from database
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const fetchBanners = {
                "Banner.useEffect.fetchBanners": async ()=>{
                    try {
                        const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                        const url = `${apiBaseUrl}/api/banners`;
                        // Data should already be cached from DataPrefetcher
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(url);
                        if (data && data.success && data.data.length > 0) {
                            // Filter only active banners
                            const activeBanners = data.data.filter({
                                "Banner.useEffect.fetchBanners.activeBanners": (banner)=>banner.status === 'active'
                            }["Banner.useEffect.fetchBanners.activeBanners"]);
                            setBannerData(activeBanners);
                        } else {
                            setBannerData([]);
                        }
                    } catch (error) {
                        console.error('Banner fetch error:', error.message);
                        setBannerData([]);
                    } finally{
                        setIsLoading(false);
                        setMounted(true);
                    }
                }
            }["Banner.useEffect.fetchBanners"];
            fetchBanners();
        }
    }["Banner.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            if (bannerData.length === 0) return;
            const timer = setInterval({
                "Banner.useEffect.timer": ()=>{
                    setCurrentSlide({
                        "Banner.useEffect.timer": (prev)=>(prev + 1) % bannerData.length
                    }["Banner.useEffect.timer"]);
                }
            }["Banner.useEffect.timer"], 5000);
            return ({
                "Banner.useEffect": ()=>clearInterval(timer)
            })["Banner.useEffect"];
        }
    }["Banner.useEffect"], [
        bannerData.length
    ]);
    const goToSlide = (index)=>{
        setCurrentSlide(index);
    };
    const nextSlide = ()=>{
        setCurrentSlide((prev)=>(prev + 1) % bannerData.length);
    };
    const prevSlide = ()=>{
        setCurrentSlide((prev)=>(prev - 1 + bannerData.length) % bannerData.length);
    };
    // Show loading state
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl bg-gray-200 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 68,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600",
                        children: "লোড হচ্ছে..."
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 69,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 67,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
            lineNumber: 66,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Show message if no banners - only after mounting and loading complete
    if (!isLoading && mounted && bannerData.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl md:text-3xl font-bold mb-2",
                        children: "কোন ব্যানার পাওয়া যায়নি"
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 80,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-200",
                        children: "শীঘ্রই নতুন ব্যানার যোগ করা হবে"
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 81,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 79,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
            lineNumber: 78,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "jsx-2d6da42cfccda56c" + " " + "relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl",
        children: [
            bannerData.map((banner, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-2d6da42cfccda56c" + " " + `absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-2d6da42cfccda56c" + " " + "relative w-full h-full",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: banner.imageUrl || '/logo1.png',
                                    alt: banner.title,
                                    loading: index === 0 ? "eager" : "lazy",
                                    onError: (e)=>{
                                        console.error('Banner image failed to load:', banner.imageUrl);
                                        e.target.src = '/logo1.png'; // Fallback to local image
                                    },
                                    onLoad: ()=>{
                                        console.log('Banner image loaded successfully:', banner.imageUrl);
                                    },
                                    className: "jsx-2d6da42cfccda56c" + " " + "w-full h-full object-cover object-center"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 99,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2d6da42cfccda56c" + " " + "absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 sm:from-black/70 sm:via-black/50 sm:to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 113,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 98,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-2d6da42cfccda56c" + " " + "absolute inset-0 flex items-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-2d6da42cfccda56c" + " " + "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-2d6da42cfccda56c" + " " + "max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "jsx-2d6da42cfccda56c" + " " + "text-2xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-2 sm:mb-3 md:mb-4 animate-fade-in leading-tight",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-2d6da42cfccda56c",
                                                children: banner.title
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 122,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                            lineNumber: 121,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        banner.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "jsx-2d6da42cfccda56c" + " " + "text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-2 sm:mb-3 md:mb-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-2d6da42cfccda56c" + " " + "text-white animate-fade-in-delay-1",
                                                children: banner.subtitle
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 130,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                            lineNumber: 129,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 119,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 118,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 117,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, banner._id, true, {
                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                    lineNumber: 91,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-2d6da42cfccda56c" + " " + "absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3 z-10",
                children: bannerData.map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>goToSlide(index),
                        "aria-label": `Go to slide ${index + 1}`,
                        className: "jsx-2d6da42cfccda56c" + " " + `h-2 sm:h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-8 sm:w-12 bg-[#0F3A47] shadow-lg shadow-emerald-500/50' : 'w-2 sm:w-3 bg-white/50 hover:bg-white/80'}`
                    }, index, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 164,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 162,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "2d6da42cfccda56c",
                children: "@keyframes fadeIn{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-fade-in.jsx-2d6da42cfccda56c{animation:.8s ease-out fadeIn}.animate-fade-in-delay-1.jsx-2d6da42cfccda56c{animation:.8s ease-out .2s both fadeIn}.animate-fade-in-delay-2.jsx-2d6da42cfccda56c{animation:.8s ease-out .4s both fadeIn}.animate-fade-in-delay-3.jsx-2d6da42cfccda56c{animation:.8s ease-out .6s both fadeIn}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
        lineNumber: 88,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Banner, "+zamR+iJCfYQbea2WrUcC0vyHII=");
_c = Banner;
const __TURBOPACK__default__export__ = Banner;
var _c;
__turbopack_context__.k.register(_c, "Banner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Topcategory/Topcategory.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const Topcategory = ()=>{
    _s();
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true); // Start with true for proper loading
    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name)=>{
        return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\u0980-\u09FF\-]+/g, '').replace(/\-\-+/g, '-');
    };
    // Get category icon from database
    const getCategoryIcon = (category)=>{
        return category.icon || null;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Topcategory.useEffect": ()=>{
            const fetchCategories = {
                "Topcategory.useEffect.fetchCategories": async ()=>{
                    try {
                        const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                        const url = apiBaseUrl + '/api/categories';
                        // Data should already be cached from DataPrefetcher
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(url);
                        if (data && data.success) {
                            // Filter active categories that should be displayed in Topcategory
                            const topCategories = data.data.filter({
                                "Topcategory.useEffect.fetchCategories.topCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'topcategory' || cat.displayIn === 'both')
                            }["Topcategory.useEffect.fetchCategories.topCategories"]).slice(0, 8); // Limit to 8 categories for top section
                            setCategories(topCategories);
                        } else {
                            setCategories([]);
                        }
                    } catch (error) {
                        console.error('Fetch error:', error.message);
                        setCategories([]);
                    } finally{
                        setLoading(false);
                    }
                }
            }["Topcategory.useEffect.fetchCategories"];
            fetchCategories();
        }
    }["Topcategory.useEffect"], []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-4 sm:py-6 md:py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-4 lg:grid-cols-8",
                    children: [
                        ...Array(8)
                    ].map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center justify-center animate-pulse",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md bg-gray-200"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                    lineNumber: 63,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 w-16 bg-gray-200 rounded"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                    lineNumber: 64,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, idx, true, {
                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                            lineNumber: 62,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                    lineNumber: 60,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                lineNumber: 59,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
            lineNumber: 58,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-494378fb12f15920" + " " + "py-4 sm:py-6 md:py-8 ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-494378fb12f15920" + " " + " mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-494378fb12f15920" + " " + "grid grid-cols-4 lg:grid-cols-8 ",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-494378fb12f15920" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-494378fb12f15920" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
                                        children: getCategoryIcon(category) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: getCategoryIcon(category),
                                            alt: category.name,
                                            width: 80,
                                            height: 80,
                                            className: "w-full h-full object-contain",
                                            unoptimized: true
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                            lineNumber: 91,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-494378fb12f15920" + " " + "w-full h-full flex items-center justify-center text-4xl",
                                            children: "📂"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                            lineNumber: 100,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 89,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "jsx-494378fb12f15920" + " " + "text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 107,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    category.subcategories && category.subcategories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "jsx-494378fb12f15920" + " " + "mt-1 text-[10px] text-blue-600 font-medium flex items-center gap-1",
                                        children: [
                                            category.subcategories.length,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                className: "jsx-494378fb12f15920" + " " + "w-3 h-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M9 5l7 7-7 7",
                                                    className: "jsx-494378fb12f15920"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                                    lineNumber: 116,
                                                    columnNumber: 45
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                                lineNumber: 115,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 113,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                lineNumber: 87,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, category._id, false, {
                            fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                            lineNumber: 81,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                    lineNumber: 79,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                lineNumber: 75,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "494378fb12f15920",
                children: "@keyframes shimmer{0%{transform:translate(-100%)}to{transform:translate(100%)}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
        lineNumber: 74,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Topcategory, "Ku/3fYTZ4p+HhLbl/Ex0fsiHh1U=");
_c = Topcategory;
const __TURBOPACK__default__export__ = Topcategory;
var _c;
__turbopack_context__.k.register(_c, "Topcategory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Featured/Featured.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const Featured = ()=>{
    _s();
    const scrollContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [selectedNews, setSelectedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isModalOpen, setIsModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [featuredNews, setFeaturedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true); // Start with true for proper loading
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Fetch featured items from database
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            const fetchFeatured = {
                "Featured.useEffect.fetchFeatured": async ()=>{
                    try {
                        setError(null);
                        const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                        const url = `${apiBaseUrl}/api/featured`;
                        // Data should already be cached from DataPrefetcher
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(url);
                        if (data && data.success && data.data) {
                            // Filter only active items and format for display
                            const activeItems = data.data.filter({
                                "Featured.useEffect.fetchFeatured.activeItems": (item)=>item.status === 'active'
                            }["Featured.useEffect.fetchFeatured.activeItems"]).map({
                                "Featured.useEffect.fetchFeatured.activeItems": (item)=>({
                                        id: item._id,
                                        image: item.imageUrl,
                                        title: item.title,
                                        subtitle: item.subtitle || '',
                                        description: item.description || item.subtitle || item.title,
                                        date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        }),
                                        category: item.subtitle || 'ফিচার',
                                        link: item.link || '#'
                                    })
                            }["Featured.useEffect.fetchFeatured.activeItems"]);
                            setFeaturedNews(activeItems);
                        } else {
                            setFeaturedNews([]);
                        }
                    } catch (err) {
                        console.error('Featured fetch error:', err.message);
                        setError(err.message);
                        setFeaturedNews([]);
                    } finally{
                        setLoading(false);
                    }
                }
            }["Featured.useEffect.fetchFeatured"];
            fetchFeatured();
        }
    }["Featured.useEffect"], []);
    const openModal = (news)=>{
        setSelectedNews(news);
        setIsModalOpen(true);
    };
    const closeModal = ()=>{
        setIsModalOpen(false);
        setSelectedNews(null);
    };
    // Handle body scroll lock
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            if (isModalOpen) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'unset';
            }
            return ({
                "Featured.useEffect": ()=>{
                    document.body.style.overflow = 'unset';
                }
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    // Automatic horizontal scrolling
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            const scrollContainer = scrollContainerRef.current;
            if (!scrollContainer) return;
            let scrollInterval;
            const startAutoScroll = {
                "Featured.useEffect.startAutoScroll": ()=>{
                    scrollInterval = setInterval({
                        "Featured.useEffect.startAutoScroll": ()=>{
                            if (scrollContainer) {
                                const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
                                const currentScroll = scrollContainer.scrollLeft;
                                if (currentScroll >= maxScroll) {
                                    // Reset to beginning
                                    scrollContainer.scrollTo({
                                        left: 0,
                                        behavior: 'smooth'
                                    });
                                } else {
                                    // Scroll to next item
                                    scrollContainer.scrollBy({
                                        left: scrollContainer.clientWidth,
                                        behavior: 'smooth'
                                    });
                                }
                            }
                        }
                    }["Featured.useEffect.startAutoScroll"], 4000); // Change slide every 4 seconds
                }
            }["Featured.useEffect.startAutoScroll"];
            startAutoScroll();
            // Pause on hover
            const handleMouseEnter = {
                "Featured.useEffect.handleMouseEnter": ()=>clearInterval(scrollInterval)
            }["Featured.useEffect.handleMouseEnter"];
            const handleMouseLeave = {
                "Featured.useEffect.handleMouseLeave": ()=>startAutoScroll()
            }["Featured.useEffect.handleMouseLeave"];
            scrollContainer.addEventListener('mouseenter', handleMouseEnter);
            scrollContainer.addEventListener('mouseleave', handleMouseLeave);
            return ({
                "Featured.useEffect": ()=>{
                    clearInterval(scrollInterval);
                    if (scrollContainer) {
                        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
                        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
                    }
                }
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-7461c20556efb6b0" + " " + " bg-linear-to-b from-white to-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-7461c20556efb6b0" + " " + " mx-auto ",
                children: [
                    loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-7461c20556efb6b0" + " " + "flex items-center justify-center py-20",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-7461c20556efb6b0" + " " + "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "relative w-16 h-16 mx-auto mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-7461c20556efb6b0" + " " + "absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 132,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-7461c20556efb6b0" + " " + "absolute top-0 left-0 w-full h-full border-4 border-[#0F3A47] rounded-full animate-spin border-t-transparent"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 133,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 131,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "jsx-7461c20556efb6b0" + " " + "text-gray-600 font-medium",
                                    children: "লোড হচ্ছে..."
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 135,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 130,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 129,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    error && !loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-7461c20556efb6b0" + " " + "text-center py-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-7461c20556efb6b0" + " " + "w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    className: "jsx-7461c20556efb6b0" + " " + "w-8 h-8 text-red-500",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2",
                                        d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                                        className: "jsx-7461c20556efb6b0"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 145,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 144,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 143,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "jsx-7461c20556efb6b0" + " " + "text-gray-700 text-lg font-semibold mb-2",
                                children: "তথ্য লোড করতে সমস্যা হয়েছে"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 148,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "jsx-7461c20556efb6b0" + " " + "text-gray-500",
                                children: "দয়া করে পরে আবার চেষ্টা করুন"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 149,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 142,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    !loading && !error && featuredNews.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-7461c20556efb6b0" + " " + "text-center py-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-7461c20556efb6b0" + " " + "w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    className: "jsx-7461c20556efb6b0" + " " + "w-8 h-8 text-gray-400",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2",
                                        d: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
                                        className: "jsx-7461c20556efb6b0"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 158,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 157,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 156,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "jsx-7461c20556efb6b0" + " " + "text-gray-700 text-lg font-semibold mb-2",
                                children: "কোন ফিচার পাওয়া যায়নি"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 161,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "jsx-7461c20556efb6b0" + " " + "text-gray-500",
                                children: "শীঘ্রই নতুন ফিচার যুক্ত করা হবে"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 162,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 155,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    !loading && !error && featuredNews.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-7461c20556efb6b0" + " " + "relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            ref: scrollContainerRef,
                            style: {
                                scrollSnapType: 'x mandatory'
                            },
                            className: "jsx-7461c20556efb6b0" + " " + "flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth ",
                            children: featuredNews.map((news)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        scrollSnapAlign: 'start'
                                    },
                                    onClick: ()=>openModal(news),
                                    className: "jsx-7461c20556efb6b0" + " " + "shrink-0 w-[calc(50%-8px)] md:w-[calc(25%-18px)] group cursor-pointer",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-7461c20556efb6b0" + " " + "relative  rounded-md overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-32 sm:h-36 md:h-40 lg:h-44 xl:h-48",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: news.image || '/logo1.png',
                                                alt: news.title,
                                                loading: "lazy",
                                                onError: (e)=>{
                                                    console.error('Featured image failed to load:', news.image);
                                                    e.target.src = '/logo1.png'; // Fallback to local image
                                                },
                                                onLoad: ()=>{
                                                    console.log('Featured image loaded successfully:', news.image);
                                                },
                                                className: "jsx-7461c20556efb6b0" + " " + "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 185,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-7461c20556efb6b0" + " " + "absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/20"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 200,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-7461c20556efb6b0" + " " + "absolute inset-0 p-4 sm:p-5 flex flex-col justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-7461c20556efb6b0" + " " + "flex justify-between items-start",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-7461c20556efb6b0" + " " + "bg-[#0F3A47] text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg backdrop-blur-sm",
                                                            children: news.category
                                                        }, void 0, false, {
                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                            lineNumber: 206,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                        lineNumber: 205,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-7461c20556efb6b0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "jsx-7461c20556efb6b0" + " " + "text-sm sm:text-base md:text-lg font-bold text-white mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-emerald-300 transition-colors duration-300 drop-shadow-lg leading-tight",
                                                                children: news.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                lineNumber: 216,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-7461c20556efb6b0" + " " + "inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold group-hover:gap-2.5 transition-all duration-300 border border-white/20",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-7461c20556efb6b0",
                                                                        children: "বিস্তারিত"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                        lineNumber: 221,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        fill: "none",
                                                                        stroke: "currentColor",
                                                                        viewBox: "0 0 24 24",
                                                                        className: "jsx-7461c20556efb6b0" + " " + "w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            strokeLinecap: "round",
                                                                            strokeLinejoin: "round",
                                                                            strokeWidth: "2",
                                                                            d: "M17 8l4 4m0 0l-4 4m4-4H3",
                                                                            className: "jsx-7461c20556efb6b0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                            lineNumber: 223,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                        lineNumber: 222,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                lineNumber: 220,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                        lineNumber: 212,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 203,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 183,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, news.id, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 177,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 169,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 168,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 125,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            isModalOpen && selectedNews && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onClick: closeModal,
                className: "jsx-7461c20556efb6b0" + " " + "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "jsx-7461c20556efb6b0" + " " + "relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: closeModal,
                            "aria-label": "Close modal",
                            className: "jsx-7461c20556efb6b0" + " " + "absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-red-500 rounded-full shadow-lg transition-all duration-300 group",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                className: "jsx-7461c20556efb6b0" + " " + "w-6 h-6 text-gray-700 group-hover:text-white transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2",
                                    d: "M6 18L18 6M6 6l12 12",
                                    className: "jsx-7461c20556efb6b0"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 257,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 256,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 251,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-7461c20556efb6b0" + " " + "relative h-64 sm:h-80 md:h-96 w-full",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: selectedNews.image,
                                    alt: selectedNews.title,
                                    fill: true,
                                    className: "object-cover rounded-t-2xl",
                                    unoptimized: true
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 263,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "absolute inset-0 bg-linear-to-t from-black/60 to-transparent rounded-t-2xl"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 271,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "absolute top-4 left-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-7461c20556efb6b0" + " " + "bg-[#0F3A47] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg",
                                        children: selectedNews.category
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 275,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 274,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 262,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-7461c20556efb6b0" + " " + "p-6 sm:p-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "flex items-center gap-2 text-sm text-[#0F3A47] font-medium mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            fill: "currentColor",
                                            viewBox: "0 0 20 20",
                                            className: "jsx-7461c20556efb6b0" + " " + "w-5 h-5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                fillRule: "evenodd",
                                                d: "M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z",
                                                clipRule: "evenodd",
                                                className: "jsx-7461c20556efb6b0"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 286,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 285,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-7461c20556efb6b0",
                                            children: selectedNews.date
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 288,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 284,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "jsx-7461c20556efb6b0" + " " + "text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight",
                                    children: selectedNews.title
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 292,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "prose prose-lg max-w-none",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-7461c20556efb6b0" + " " + "text-base sm:text-lg text-gray-700 leading-relaxed mb-6",
                                        children: selectedNews.description
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 298,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 297,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-7461c20556efb6b0" + " " + "flex justify-end mt-6",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: selectedNews.link,
                                        className: "inline-flex items-center gap-2 px-6 py-3 bg-[#0F3A47] hover:to-teal-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-7461c20556efb6b0",
                                                children: "সম্পূর্ণ খবর পড়ুন"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 309,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                className: "jsx-7461c20556efb6b0" + " " + "w-5 h-5",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M17 8l4 4m0 0l-4 4m4-4H3",
                                                    className: "jsx-7461c20556efb6b0"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 311,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 310,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 305,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 304,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 282,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 246,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 242,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "7461c20556efb6b0",
                children: ".scrollbar-hide.jsx-7461c20556efb6b0::-webkit-scrollbar{display:none}.scrollbar-hide.jsx-7461c20556efb6b0{-ms-overflow-style:none;scrollbar-width:none}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes slideUp{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-fadeIn.jsx-7461c20556efb6b0{animation:.3s ease-out fadeIn}.animate-slideUp.jsx-7461c20556efb6b0{animation:.4s ease-out slideUp}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 124,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Featured, "SSiVtN5R9/1cd6UzqCG7l2/GJc8=");
_c = Featured;
const __TURBOPACK__default__export__ = Featured;
var _c;
__turbopack_context__.k.register(_c, "Featured");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Components/Home/Allcategory/Allcategory.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const Allcategory = ()=>{
    _s();
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true); // Start with true for proper loading
    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name)=>{
        return name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w\u0980-\u09FF\-]+/g, '').replace(/\-\-+/g, '-');
    };
    // Get category icon from database
    const getCategoryIcon = (category)=>{
        return category.icon || null;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Allcategory.useEffect": ()=>{
            const fetchCategories = {
                "Allcategory.useEffect.fetchCategories": async ()=>{
                    try {
                        const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                        const url = apiBaseUrl + '/api/categories';
                        // Data should already be cached from DataPrefetcher
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(url);
                        if (data && data.success) {
                            // Filter active categories that should be displayed in Allcategory section
                            const allCategories = data.data.filter({
                                "Allcategory.useEffect.fetchCategories.allCategories": (cat)=>cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both')
                            }["Allcategory.useEffect.fetchCategories.allCategories"]);
                            setCategories(allCategories);
                        } else {
                            setCategories([]);
                        }
                    } catch (error) {
                        console.error('Fetch error:', error.message);
                        setCategories([]);
                    } finally{
                        setLoading(false);
                    }
                }
            }["Allcategory.useEffect.fetchCategories"];
            fetchCategories();
        }
    }["Allcategory.useEffect"], []);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-4 sm:py-6 md:py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5",
                    children: [
                        ...Array(18)
                    ].map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center justify-center animate-pulse",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md bg-gray-200"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                    lineNumber: 62,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 w-16 bg-gray-200 rounded"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                    lineNumber: 63,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, idx, true, {
                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                            lineNumber: 61,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                    lineNumber: 59,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                lineNumber: 58,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
            lineNumber: 57,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "jsx-494378fb12f15920" + " " + "py-4 sm:py-6 md:py-8 ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-494378fb12f15920" + " " + " mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-494378fb12f15920" + " " + "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-494378fb12f15920" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-494378fb12f15920" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
                                        children: getCategoryIcon(category) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: getCategoryIcon(category),
                                            alt: category.name,
                                            width: 80,
                                            height: 80,
                                            className: "w-full h-full object-contain",
                                            unoptimized: true
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 90,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-494378fb12f15920" + " " + "w-full h-full flex items-center justify-center text-4xl",
                                            children: "📂"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 99,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 88,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "jsx-494378fb12f15920" + " " + "text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 106,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    category.subcategories && category.subcategories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "jsx-494378fb12f15920" + " " + "mt-1 text-[10px] text-blue-600 font-medium flex items-center gap-1",
                                        children: [
                                            category.subcategories.length,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                className: "jsx-494378fb12f15920" + " " + "w-3 h-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: "2",
                                                    d: "M9 5l7 7-7 7",
                                                    className: "jsx-494378fb12f15920"
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                                    lineNumber: 115,
                                                    columnNumber: 45
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                                lineNumber: 114,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 112,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                lineNumber: 86,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, category._id, false, {
                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                            lineNumber: 80,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                    lineNumber: 78,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                lineNumber: 74,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "494378fb12f15920",
                children: "@keyframes shimmer{0%{transform:translate(-100%)}to{transform:translate(100%)}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
        lineNumber: 73,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Allcategory, "Ku/3fYTZ4p+HhLbl/Ex0fsiHh1U=");
_c = Allcategory;
const __TURBOPACK__default__export__ = Allcategory;
var _c;
__turbopack_context__.k.register(_c, "Allcategory");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_d70c9415._.js.map