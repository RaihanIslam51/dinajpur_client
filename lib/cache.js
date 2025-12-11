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
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache',
                    ...options.headers
                }
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            return null;
        }
    }

    const cacheKey = `api_${url}`;
    const cached = dataCache.get(cacheKey);
    
    if (cached && !options.forceRefresh) {
        return cached;
    }

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Cache successful responses
        const ttl = options.cacheTTL || 5 * 60 * 1000;
        dataCache.set(cacheKey, data, ttl);
        
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        // Return cached data if available, even if expired
        return cached || null;
    }
}

// Prefetch data for all critical endpoints
export async function prefetchAppData() {
    const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
    
    // Just warm up the connections, don't cache (since we use no-cache strategy)
    const endpoints = [
        { url: `${baseURL}/api/categories`, key: 'categories' },
        { url: `${baseURL}/api/banners`, key: 'banners' },
    ];

    const prefetchPromises = endpoints.map(async ({ url, key }) => {
        try {
            // Just fetch to warm up connection, don't store
            const response = await fetch(url, {
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache'
                }
            });
            const success = response.ok;
            console.log(`${success ? '✅' : '❌'} Prefetched ${key}:`, success ? 'Success' : 'Failed');
            return { key, success };
        } catch (error) {
            console.warn(`❌ Failed to prefetch ${key}:`, error.message);
            return { key, success: false, error: error.message };
        }
    });

    const results = await Promise.allSettled(prefetchPromises);
    console.log('📦 Connection warmup completed:', results.length, 'endpoints');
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
                    console.log('ServiceWorker registration successful');
                },
                err => {
                    console.log('ServiceWorker registration failed: ', err);
                }
            );
        });
    }
}
