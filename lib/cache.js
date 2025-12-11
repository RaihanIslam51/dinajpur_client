// Cache utility for data prefetching and storage

class DataCache {
    constructor() {
        this.cache = new Map();
        this.expiryTimes = new Map();
        this.DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes
    }

    set(key, data, ttl = this.DEFAULT_TTL) {
        this.cache.set(key, data);
        this.expiryTimes.set(key, Date.now() + ttl);
        
        // Store in localStorage for persistence
        if (typeof window !== 'undefined') {
            try {
                localStorage.setItem(`cache_${key}`, JSON.stringify({
                    data,
                    expiry: Date.now() + ttl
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
        if (typeof window !== 'undefined') {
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
        if (typeof window !== 'undefined') {
            localStorage.removeItem(`cache_${key}`);
        }
    }

    clear() {
        this.cache.clear();
        this.expiryTimes.clear();
        if (typeof window !== 'undefined') {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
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

export const dataCache = new DataCache();

// API fetch with caching (but respects no-cache headers)
export async function fetchWithCache(url, options = {}) {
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
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        console.log('Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response not OK:', response.status, response.statusText, errorText);
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Cache successful responses
        const ttl = options.cacheTTL || 5 * 60 * 1000;
        dataCache.set(cacheKey, data, ttl);
        
        return data;
    } catch (error) {
        console.error('Fetch error details:', {
            url,
            message: error.message,
            stack: error.stack
        });
        // Return cached data if available, even if expired
        console.log('Returning cached data (expired) after error');
        return cached || null;
    }
}

// Prefetch data for all critical endpoints
export async function prefetchAppData() {
    const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';
    console.log('🚀 Starting data prefetch from:', baseURL);
    
    // Prefetch and cache critical data
    const endpoints = [
        { url: `${baseURL}/api/categories`, key: 'categories', cacheTTL: 10 * 60 * 1000 }, // 10 min
        { url: `${baseURL}/api/banners`, key: 'banners', cacheTTL: 10 * 60 * 1000 }, // 10 min
        { url: `${baseURL}/api/featured`, key: 'featured', cacheTTL: 10 * 60 * 1000 }, // 10 min
    ];

    const prefetchPromises = endpoints.map(async ({ url, key, cacheTTL }) => {
        try {
            console.log(`📥 Prefetching ${key}...`);
            // Use fetchWithCache to store data for later use
            const data = await fetchWithCache(url, { cacheTTL });
            if (data && data.success) {
                console.log(`✅ Prefetched and cached ${key}:`, data.data?.length || 0, 'items');
                return { key, success: true, count: data.data?.length || 0 };
            } else {
                console.log(`⚠️ Prefetched ${key} but no data`);
                return { key, success: false };
            }
        } catch (error) {
            console.warn(`❌ Failed to prefetch ${key}:`, error.message);
            return { key, success: false, error: error.message };
        }
    });

    const results = await Promise.allSettled(prefetchPromises);
    const successCount = results.filter(r => r.status === 'fulfilled' && r.value?.success).length;
    console.log(`📦 Data prefetch completed: ${successCount}/${endpoints.length} successful`);
    
    // Log cache status
    if (typeof window !== 'undefined') {
        const cacheKeys = Object.keys(localStorage).filter(k => k.startsWith('cache_'));
        console.log(`💾 Browser cache status: ${cacheKeys.length} items stored`);
    }
    
    return results;
}

// Preload critical resources
export function preloadResources() {
    if (typeof window === 'undefined') return;

    // Preload images
    const criticalImages = [
        '/logo1.png',
        '/doctor/physician.png',
        '/wedding/banner.png',
        '/mistri/electrician.png',
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Service Worker registration for offline support
export function registerServiceWorker() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').then(
                () => {
                    console.log('✅ ServiceWorker registration successful');
                },
                err => {
                    console.log('❌ ServiceWorker registration failed: ', err);
                }
            );
        });
    }
}

// Utility: Get cache statistics
export function getCacheStats() {
    if (typeof window === 'undefined') return null;
    
    const stats = {
        totalItems: 0,
        totalSize: 0,
        items: []
    };
    
    const keys = Object.keys(localStorage).filter(k => k.startsWith('cache_'));
    stats.totalItems = keys.length;
    
    keys.forEach(key => {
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

// Utility: Clear all cache
export function clearAllCache() {
    dataCache.clear();
    console.log('🗑️ All cache cleared');
}

// Make cache utilities available globally for debugging
if (typeof window !== 'undefined') {
    window.cacheUtils = {
        getStats: getCacheStats,
        clearCache: clearAllCache,
        viewCache: () => {
            const stats = getCacheStats();
            console.table(stats?.items || []);
            return stats;
        }
    };
    console.log('💡 Cache utilities available: window.cacheUtils.getStats(), window.cacheUtils.clearCache(), window.cacheUtils.viewCache()');
}
