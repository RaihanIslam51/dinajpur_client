// Cache utility for data prefetching and storage
// Import professional cache manager
import { cacheManager } from './cacheManager';

class DataCache {
    constructor() {
        this.cache = new Map();
        this.expiryTimes = new Map();
        this.DEFAULT_TTL = Infinity; // Unlimited cache time by default
    }

    set(key, data, ttl = this.DEFAULT_TTL) {
        this.cache.set(key, data);
        // If TTL is Infinity, set expiry to a far future date (100 years from now)
        const expiryTime = ttl === Infinity ? Date.now() + (100 * 365 * 24 * 60 * 60 * 1000) : Date.now() + ttl;
        this.expiryTimes.set(key, expiryTime);
        
        // Store in localStorage for persistence
        if (typeof window !== 'undefined') {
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

export function getCachedDataSync(url) {
    if (typeof window === 'undefined') return null;
    const cacheKey = `api_${url}`;
    const res = dataCache.get(cacheKey);
    if (res) return res;

    // Direct key fallback check
    return dataCache.get(url);
}

// Export professional cache manager
export { cacheManager } from './cacheManager';
export { dataLoader } from './dataLoader';

// API fetch with caching (but respects no-cache headers)
export async function fetchWithCache(rawUrl, options = {}) {
    // Sanitize double /api/api/ occurrences automatically
    const url = typeof rawUrl === 'string' ? rawUrl.replace(/\/api\/api\//g, '/api/') : rawUrl;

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
        if (typeof window === 'undefined') {
            console.log('Server-side fetch, skipping for now');
            return cached || null;
        }
        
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
        }
        // Check if it's a network error
        else if (error.message.includes('fetch') || error.name === 'TypeError') {
            console.warn('🌐 Network error for:', url, '- using cached data if available');
        }
        else {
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

// Prefetch data for all critical endpoints
export async function prefetchAppData() {
    let rawBaseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    if (!rawBaseURL.endsWith('/api') && !rawBaseURL.includes('/api/')) {
        rawBaseURL = rawBaseURL.replace(/\/+$/, '') + '/api';
    }
    const baseURL = rawBaseURL.replace(/\/+$/, '');
    console.log('🚀 Starting comprehensive data prefetch from:', baseURL);
    
    // Prefetch and cache ALL data with unlimited cache time
    const endpoints = [
        // Core data
        { url: `${baseURL}/categories`, key: 'categories', cacheTTL: Infinity },
        { url: `${baseURL}/banners`, key: 'banners', cacheTTL: Infinity },
        { url: `${baseURL}/featured`, key: 'featured', cacheTTL: Infinity },
        
        // All category entries (unified endpoint)
        { url: `${baseURL}/categories/entries/all?status=active`, key: 'all-entries', cacheTTL: Infinity },
        
        // All service-specific endpoints
        { url: `${baseURL}/hospitals`, key: 'hospitals', cacheTTL: Infinity },
        { url: `${baseURL}/hotels`, key: 'hotels', cacheTTL: Infinity },
        { url: `${baseURL}/restaurants`, key: 'restaurants', cacheTTL: Infinity },
        { url: `${baseURL}/bus-services`, key: 'bus-services', cacheTTL: Infinity },
        { url: `${baseURL}/train-services`, key: 'train-services', cacheTTL: Infinity },
        { url: `${baseURL}/blood-services`, key: 'blood-services', cacheTTL: Infinity },
        { url: `${baseURL}/courier-services`, key: 'courier-services', cacheTTL: Infinity },
        { url: `${baseURL}/fire-services`, key: 'fire-services', cacheTTL: Infinity },
        { url: `${baseURL}/police-stations`, key: 'police-stations', cacheTTL: Infinity },
        { url: `${baseURL}/diagnostic-centers`, key: 'diagnostic-centers', cacheTTL: Infinity },
        { url: `${baseURL}/teachers`, key: 'teachers', cacheTTL: Infinity },
        { url: `${baseURL}/jobs`, key: 'jobs', cacheTTL: Infinity },
        { url: `${baseURL}/properties`, key: 'properties', cacheTTL: Infinity },
        { url: `${baseURL}/house-rentals`, key: 'house-rentals', cacheTTL: Infinity },
        { url: `${baseURL}/market-rates`, key: 'market-rates', cacheTTL: Infinity },
        { url: `${baseURL}/tourist-places`, key: 'tourist-places', cacheTTL: Infinity },
        { url: `${baseURL}/entrepreneurs`, key: 'entrepreneurs', cacheTTL: Infinity },
        { url: `${baseURL}/municipal-services`, key: 'municipal-services', cacheTTL: Infinity },
        { url: `${baseURL}/electricity-offices`, key: 'electricity-offices', cacheTTL: Infinity },
        { url: `${baseURL}/products`, key: 'products', cacheTTL: Infinity },
    ];

    const prefetchPromises = endpoints.map(async ({ url, key, cacheTTL }) => {
        try {
            console.log(`📥 Prefetching ${key}...`);
            // Use fetchWithCache to store data for later use
            const data = await fetchWithCache(url, { cacheTTL });
            if (data && data.success) {
                console.log(`✅ Prefetched and cached ${key}:`, data.data?.length || 0, 'items');
                return { key, success: true, count: data.data?.length || 0 };
            } else if (data) {
                console.log(`⚠️ Prefetched ${key} but no success flag`);
                return { key, success: true, count: 0 };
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
        
        // Calculate total cache size
        let totalSize = 0;
        cacheKeys.forEach(key => {
            const value = localStorage.getItem(key);
            if (value) totalSize += value.length;
        });
        console.log(`📊 Total cache size: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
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
