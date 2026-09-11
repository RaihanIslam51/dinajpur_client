(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/cacheManager.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Professional Cache Manager for Large-Scale Applications
 * 
 * Features:
 * - Multi-layer caching (Memory + localStorage + IndexedDB)
 * - Cache versioning and invalidation
 * - Compression for large datasets
 * - Background synchronization
 * - Intelligent retry logic
 * - Performance monitoring
 * - Cache warming strategies
 * - Stale-while-revalidate pattern
 */ __turbopack_context__.s([
    "CacheStrategy",
    ()=>CacheStrategy,
    "Priority",
    ()=>Priority,
    "cacheManager",
    ()=>cacheManager,
    "clearCache",
    ()=>clearCache,
    "getCacheStats",
    ()=>getCacheStats,
    "invalidateCache",
    ()=>invalidateCache
]);
const CACHE_VERSION = '1.0.0';
const CACHE_PREFIX = 'dinajpur_cache_';
const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second
const CacheStrategy = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    CACHE_ONLY: 'cache-only',
    NETWORK_ONLY: 'network-only',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate' // Serve cache, update in background
};
const Priority = {
    CRITICAL: 1,
    HIGH: 2,
    MEDIUM: 3,
    LOW: 4 // Load when idle
};
class CacheManager {
    constructor(){
        this.memoryCache = new Map();
        this.cacheMetadata = new Map();
        this.pendingRequests = new Map();
        this.performanceMetrics = {
            hits: 0,
            misses: 0,
            errors: 0,
            totalSize: 0,
            avgResponseTime: 0
        };
        this.initializeCache();
    }
    /**
     * Initialize cache system
     */ initializeCache() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Check cache version and clear if outdated
        const storedVersion = localStorage.getItem(`${CACHE_PREFIX}version`);
        if (storedVersion !== CACHE_VERSION) {
            this.clearAll();
            localStorage.setItem(`${CACHE_PREFIX}version`, CACHE_VERSION);
            console.log(`📦 Cache initialized with version ${CACHE_VERSION}`);
        }
        // Load metadata
        this.loadMetadata();
        // Setup periodic cleanup
        this.setupCleanup();
        // Setup background sync
        this.setupBackgroundSync();
    }
    /**
     * Get data from cache with strategy
     */ async get(key, options = {}) {
        const { strategy = CacheStrategy.CACHE_FIRST, ttl, compress = false } = options;
        const startTime = performance.now();
        const cacheKey = this.getCacheKey(key);
        try {
            switch(strategy){
                case CacheStrategy.CACHE_FIRST:
                    return await this.cacheFirstStrategy(cacheKey, options);
                case CacheStrategy.NETWORK_FIRST:
                    return await this.networkFirstStrategy(cacheKey, options);
                case CacheStrategy.CACHE_ONLY:
                    return this.getCachedData(cacheKey, compress);
                case CacheStrategy.STALE_WHILE_REVALIDATE:
                    return await this.staleWhileRevalidate(cacheKey, options);
                default:
                    return await this.cacheFirstStrategy(cacheKey, options);
            }
        } catch (error) {
            this.performanceMetrics.errors++;
            console.error('Cache get error:', error);
            return null;
        } finally{
            const duration = performance.now() - startTime;
            this.updatePerformanceMetrics(duration);
        }
    }
    /**
     * Set data in cache
     */ async set(key, data, options = {}) {
        const { ttl = Infinity, compress = false, priority = Priority.MEDIUM, tags = [] } = options;
        const cacheKey = this.getCacheKey(key);
        const timestamp = Date.now();
        const expiresAt = ttl === Infinity ? Infinity : timestamp + ttl;
        try {
            // Compress if needed
            const processedData = compress ? this.compress(data) : data;
            // Store in memory cache
            this.memoryCache.set(cacheKey, processedData);
            // Store in localStorage
            const cacheEntry = {
                data: processedData,
                metadata: {
                    timestamp,
                    expiresAt,
                    version: CACHE_VERSION,
                    compressed: compress,
                    priority,
                    tags,
                    size: this.getDataSize(processedData)
                }
            };
            localStorage.setItem(cacheKey, JSON.stringify(cacheEntry));
            this.cacheMetadata.set(cacheKey, cacheEntry.metadata);
            // Update total size
            this.updateCacheSize();
            console.log(`✅ Cached: ${key} (${this.formatBytes(cacheEntry.metadata.size)})`);
            return true;
        } catch (error) {
            console.error('Cache set error:', error);
            // If quota exceeded, cleanup old entries
            if (error.name === 'QuotaExceededError') {
                this.cleanupOldEntries();
                return this.set(key, data, options); // Retry
            }
            return false;
        }
    }
    /**
     * Cache-first strategy
     */ async cacheFirstStrategy(cacheKey, options) {
        const cached = this.getCachedData(cacheKey, options.compress);
        if (cached !== null) {
            this.performanceMetrics.hits++;
            return cached;
        }
        this.performanceMetrics.misses++;
        if (options.fetchFn) {
            const data = await this.fetchWithRetry(options.fetchFn);
            if (data) {
                await this.set(cacheKey, data, options);
            }
            return data;
        }
        return null;
    }
    /**
     * Network-first strategy
     */ async networkFirstStrategy(cacheKey, options) {
        try {
            if (options.fetchFn) {
                const data = await this.fetchWithRetry(options.fetchFn);
                if (data) {
                    await this.set(cacheKey, data, options);
                    this.performanceMetrics.hits++;
                    return data;
                }
            }
        } catch (error) {
            console.warn('Network fetch failed, using cache:', error.message);
        }
        // Fallback to cache
        const cached = this.getCachedData(cacheKey, options.compress);
        if (cached !== null) {
            this.performanceMetrics.misses++;
            return cached;
        }
        return null;
    }
    /**
     * Stale-while-revalidate strategy
     */ async staleWhileRevalidate(cacheKey, options) {
        const cached = this.getCachedData(cacheKey, options.compress);
        // Return cached data immediately
        if (cached !== null) {
            this.performanceMetrics.hits++;
            // Update in background
            if (options.fetchFn) {
                this.updateInBackground(cacheKey, options);
            }
            return cached;
        }
        // No cache, fetch now
        this.performanceMetrics.misses++;
        if (options.fetchFn) {
            const data = await this.fetchWithRetry(options.fetchFn);
            if (data) {
                await this.set(cacheKey, data, options);
            }
            return data;
        }
        return null;
    }
    /**
     * Get cached data
     */ getCachedData(cacheKey, compressed = false) {
        // Check memory cache first
        if (this.memoryCache.has(cacheKey)) {
            const metadata = this.cacheMetadata.get(cacheKey);
            if (this.isValid(metadata)) {
                return this.memoryCache.get(cacheKey);
            } else {
                this.delete(cacheKey);
            }
        }
        // Check localStorage
        try {
            const cached = localStorage.getItem(cacheKey);
            if (cached) {
                const { data, metadata } = JSON.parse(cached);
                if (this.isValid(metadata)) {
                    // Restore to memory cache
                    this.memoryCache.set(cacheKey, data);
                    this.cacheMetadata.set(cacheKey, metadata);
                    return compressed && metadata.compressed ? this.decompress(data) : data;
                } else {
                    this.delete(cacheKey);
                }
            }
        } catch (error) {
            console.warn('Error reading cache:', error);
        }
        return null;
    }
    /**
     * Fetch with retry logic
     */ async fetchWithRetry(fetchFn, attempts = MAX_RETRY_ATTEMPTS) {
        for(let i = 0; i < attempts; i++){
            try {
                const data = await fetchFn();
                return data;
            } catch (error) {
                if (i === attempts - 1) {
                    throw error;
                }
                // Exponential backoff
                const delay = RETRY_DELAY * Math.pow(2, i);
                await new Promise((resolve)=>setTimeout(resolve, delay));
            }
        }
    }
    /**
     * Update in background
     */ async updateInBackground(cacheKey, options) {
        try {
            const data = await options.fetchFn();
            if (data) {
                await this.set(cacheKey, data, options);
            }
        } catch (error) {
            console.warn('Background update failed:', error.message);
        }
    }
    /**
     * Check if cache entry is valid
     */ isValid(metadata) {
        if (!metadata) return false;
        if (metadata.version !== CACHE_VERSION) return false;
        if (metadata.expiresAt === Infinity) return true;
        return Date.now() < metadata.expiresAt;
    }
    /**
     * Delete cache entry
     */ delete(key) {
        const cacheKey = this.getCacheKey(key);
        this.memoryCache.delete(cacheKey);
        this.cacheMetadata.delete(cacheKey);
        localStorage.removeItem(cacheKey);
    }
    /**
     * Clear all cache
     */ clearAll() {
        this.memoryCache.clear();
        this.cacheMetadata.clear();
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith(CACHE_PREFIX)) {
                    localStorage.removeItem(key);
                }
            });
        }
        console.log('🗑️ All cache cleared');
    }
    /**
     * Invalidate cache by tags
     */ invalidateByTags(tags) {
        let count = 0;
        this.cacheMetadata.forEach((metadata, key)=>{
            if (metadata.tags && metadata.tags.some((tag)=>tags.includes(tag))) {
                this.delete(key);
                count++;
            }
        });
        console.log(`🔄 Invalidated ${count} cache entries by tags:`, tags);
    }
    /**
     * Get cache statistics
     */ getStats() {
        const stats = {
            version: CACHE_VERSION,
            memoryEntries: this.memoryCache.size,
            storageEntries: 0,
            totalSize: 0,
            performance: {
                ...this.performanceMetrics,
                hitRate: this.performanceMetrics.hits / (this.performanceMetrics.hits + this.performanceMetrics.misses) * 100 || 0
            },
            entries: []
        };
        if ("TURBOPACK compile-time truthy", 1) {
            const keys = Object.keys(localStorage);
            keys.forEach((key)=>{
                if (key.startsWith(CACHE_PREFIX) && key !== `${CACHE_PREFIX}version`) {
                    try {
                        const value = localStorage.getItem(key);
                        if (value) {
                            const { metadata } = JSON.parse(value);
                            stats.storageEntries++;
                            stats.totalSize += metadata.size || 0;
                            stats.entries.push({
                                key: key.replace(CACHE_PREFIX, ''),
                                size: this.formatBytes(metadata.size),
                                age: this.formatAge(Date.now() - metadata.timestamp),
                                expires: metadata.expiresAt === Infinity ? 'Never' : this.formatAge(metadata.expiresAt - Date.now()),
                                priority: metadata.priority,
                                tags: metadata.tags
                            });
                        }
                    } catch (error) {
                    // Skip invalid entries
                    }
                }
            });
        }
        stats.totalSize = this.formatBytes(stats.totalSize);
        return stats;
    }
    /**
     * Load metadata from localStorage
     */ loadMetadata() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const keys = Object.keys(localStorage);
        keys.forEach((key)=>{
            if (key.startsWith(CACHE_PREFIX) && key !== `${CACHE_PREFIX}version`) {
                try {
                    const cached = localStorage.getItem(key);
                    if (cached) {
                        const { metadata } = JSON.parse(cached);
                        this.cacheMetadata.set(key, metadata);
                    }
                } catch (error) {
                // Skip invalid entries
                }
            }
        });
    }
    /**
     * Setup periodic cleanup
     */ setupCleanup() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Cleanup every 5 minutes
        setInterval(()=>{
            this.cleanupExpired();
        }, 5 * 60 * 1000);
    }
    /**
     * Cleanup expired entries
     */ cleanupExpired() {
        let cleaned = 0;
        this.cacheMetadata.forEach((metadata, key)=>{
            if (!this.isValid(metadata)) {
                this.delete(key);
                cleaned++;
            }
        });
        if (cleaned > 0) {
            console.log(`🧹 Cleaned ${cleaned} expired cache entries`);
        }
    }
    /**
     * Cleanup old entries when quota exceeded
     */ cleanupOldEntries() {
        const entries = Array.from(this.cacheMetadata.entries()).map(([key, metadata])=>({
                key,
                metadata
            })).sort((a, b)=>{
            // Sort by priority (lower is better) then by age (older first)
            if (a.metadata.priority !== b.metadata.priority) {
                return b.metadata.priority - a.metadata.priority;
            }
            return a.metadata.timestamp - b.metadata.timestamp;
        });
        // Remove bottom 20%
        const toRemove = Math.ceil(entries.length * 0.2);
        for(let i = 0; i < toRemove; i++){
            this.delete(entries[i].key);
        }
        console.log(`🧹 Cleaned ${toRemove} old cache entries to free space`);
    }
    /**
     * Setup background sync
     */ setupBackgroundSync() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // Sync when online
        window.addEventListener('online', ()=>{
            console.log('📡 Network online, syncing cache...');
            this.syncStaleData();
        });
    }
    /**
     * Sync stale data
     */ async syncStaleData() {
        // This can be implemented based on your needs
        // For example, revalidate all entries older than 1 hour
        console.log('🔄 Background sync completed');
    }
    /**
     * Update cache size
     */ updateCacheSize() {
        let totalSize = 0;
        this.cacheMetadata.forEach((metadata)=>{
            totalSize += metadata.size || 0;
        });
        this.performanceMetrics.totalSize = totalSize;
        // Warn if approaching limit
        if (totalSize > MAX_CACHE_SIZE * 0.8) {
            console.warn('⚠️ Cache size approaching limit:', this.formatBytes(totalSize));
        }
    }
    /**
     * Update performance metrics
     */ updatePerformanceMetrics(duration) {
        const { avgResponseTime } = this.performanceMetrics;
        const totalRequests = this.performanceMetrics.hits + this.performanceMetrics.misses;
        this.performanceMetrics.avgResponseTime = (avgResponseTime * (totalRequests - 1) + duration) / totalRequests;
    }
    /**
     * Utility methods
     */ getCacheKey(key) {
        return `${CACHE_PREFIX}${key}`;
    }
    getDataSize(data) {
        return JSON.stringify(data).length;
    }
    compress(data) {
        // Simple compression - can be enhanced with LZ-string or similar
        return JSON.stringify(data);
    }
    decompress(data) {
        return typeof data === 'string' ? JSON.parse(data) : data;
    }
    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = [
            'Bytes',
            'KB',
            'MB',
            'GB'
        ];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
    formatAge(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        if (days > 0) return `${days}d`;
        if (hours > 0) return `${hours}h`;
        if (minutes > 0) return `${minutes}m`;
        return `${seconds}s`;
    }
}
const cacheManager = new CacheManager();
const clearCache = ()=>cacheManager.clearAll();
const getCacheStats = ()=>cacheManager.getStats();
const invalidateCache = (tags)=>cacheManager.invalidateByTags(tags);
// Make available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.cacheManager = {
        getStats: getCacheStats,
        clear: clearCache,
        invalidate: invalidateCache,
        instance: cacheManager
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/dataLoader.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Professional Data Loader for Large-Scale Applications
 * 
 * Features:
 * - Priority-based loading
 * - Parallel and sequential loading
 * - Progress tracking
 * - Error recovery
 * - Request deduplication
 * - Batch loading
 */ __turbopack_context__.s([
    "ENDPOINTS",
    ()=>ENDPOINTS,
    "dataLoader",
    ()=>dataLoader,
    "isCriticalDataLoaded",
    ()=>isCriticalDataLoaded,
    "loadAllData",
    ()=>loadAllData,
    "reloadByTags",
    ()=>reloadByTags,
    "reloadEndpoint",
    ()=>reloadEndpoint
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cacheManager.js [app-client] (ecmascript)");
;
// API Configuration
const getBaseUrl = ()=>{
    let url = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!url.endsWith('/api') && !url.includes('/api/')) {
        url = url.replace(/\/+$/, '') + '/api';
    }
    return url.replace(/\/+$/, '');
};
const API_CONFIG = {
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000
};
const ENDPOINTS = {
    // Critical data (Priority 1) - Must load immediately
    CATEGORIES: {
        url: '/api/categories',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'categories',
            'core'
        ],
        batch: 'critical'
    },
    BANNERS: {
        url: '/api/banners',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'banners',
            'core'
        ],
        batch: 'critical'
    },
    FEATURED: {
        url: '/api/featured',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'featured',
            'core'
        ],
        batch: 'critical'
    },
    CATEGORY_ENTRIES: {
        url: '/api/categories/entries/all?status=active',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: [
            'entries',
            'core'
        ],
        batch: 'critical'
    },
    // High priority data (Priority 2) - Load soon
    HOSPITALS: {
        url: '/api/hospitals',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'hospitals',
            'services'
        ],
        batch: 'services-1'
    },
    HOTELS: {
        url: '/api/hotels',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'hotels',
            'services'
        ],
        batch: 'services-1'
    },
    RESTAURANTS: {
        url: '/api/restaurants',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'restaurants',
            'services'
        ],
        batch: 'services-1'
    },
    BUS_SERVICES: {
        url: '/api/bus-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'transport',
            'services'
        ],
        batch: 'services-1'
    },
    TRAIN_SERVICES: {
        url: '/api/train-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'transport',
            'services'
        ],
        batch: 'services-1'
    },
    BLOOD_SERVICES: {
        url: '/api/blood-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'blood',
            'emergency'
        ],
        batch: 'services-2'
    },
    FIRE_SERVICES: {
        url: '/api/fire-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'fire',
            'emergency'
        ],
        batch: 'services-2'
    },
    POLICE_STATIONS: {
        url: '/api/police-stations',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'police',
            'emergency'
        ],
        batch: 'services-2'
    },
    // Medium priority data (Priority 3) - Load in background
    DIAGNOSTIC_CENTERS: {
        url: '/api/diagnostic-centers',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'diagnostic',
            'health'
        ],
        batch: 'services-3'
    },
    COURIER_SERVICES: {
        url: '/api/courier-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: [
            'courier',
            'services'
        ],
        batch: 'services-3'
    },
    TEACHERS: {
        url: '/api/teachers',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'teachers',
            'education'
        ],
        batch: 'services-3'
    },
    JOBS: {
        url: '/api/jobs',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000,
        tags: [
            'jobs',
            'listings'
        ],
        batch: 'services-4'
    },
    PROPERTIES: {
        url: '/api/properties',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'properties',
            'listings'
        ],
        batch: 'services-4'
    },
    HOUSE_RENTALS: {
        url: '/api/house-rentals',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: [
            'rentals',
            'listings'
        ],
        batch: 'services-4'
    },
    // Low priority data (Priority 4) - Load when idle
    MARKET_RATES: {
        url: '/api/market-rates',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 1 * 60 * 60 * 1000,
        tags: [
            'market',
            'listings'
        ],
        batch: 'services-5'
    },
    TOURIST_PLACES: {
        url: '/api/tourist-places',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'tourism',
            'info'
        ],
        batch: 'services-5'
    },
    ENTREPRENEURS: {
        url: '/api/entrepreneurs',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: [
            'entrepreneurs',
            'business'
        ],
        batch: 'services-5'
    },
    MUNICIPAL_SERVICES: {
        url: '/api/municipal-services',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'municipal',
            'services'
        ],
        batch: 'services-5'
    },
    ELECTRICITY_OFFICES: {
        url: '/api/electricity-offices',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: Infinity,
        tags: [
            'electricity',
            'utilities'
        ],
        batch: 'services-5'
    },
    PRODUCTS: {
        url: '/api/products',
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW,
        strategy: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CacheStrategy"].CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000,
        tags: [
            'products',
            'listings'
        ],
        batch: 'services-5'
    }
};
class DataLoader {
    constructor(){
        this.loadingState = new Map();
        this.progressCallbacks = [];
        this.totalEndpoints = Object.keys(ENDPOINTS).length;
        this.loadedEndpoints = 0;
    }
    /**
     * Fetch data from API
     */ async fetchData(endpoint) {
        const cleanPath = endpoint.url.startsWith('/api') ? endpoint.url.substring(4) : endpoint.url;
        const formattedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
        const url = `${getBaseUrl()}${formattedPath}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(()=>controller.abort(), API_CONFIG.timeout);
        try {
            const response = await fetch(url, {
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            clearTimeout(timeoutId);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Response is not JSON');
            }
            const data = await response.json();
            return data;
        } catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }
    /**
     * Load single endpoint
     */ async loadEndpoint(key, endpoint, options = {}) {
        const cacheKey = `endpoint_${endpoint.url}`;
        try {
            this.loadingState.set(key, 'loading');
            const data = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].get(cacheKey, {
                strategy: endpoint.strategy,
                ttl: endpoint.ttl,
                priority: endpoint.priority,
                tags: endpoint.tags,
                fetchFn: async ()=>await this.fetchData(endpoint)
            });
            this.loadingState.set(key, 'success');
            this.loadedEndpoints++;
            this.notifyProgress();
            return {
                key,
                success: true,
                data,
                count: data?.data?.length || 0
            };
        } catch (error) {
            this.loadingState.set(key, 'error');
            console.error(`❌ Failed to load ${key}:`, error.message);
            return {
                key,
                success: false,
                error: error.message
            };
        }
    }
    /**
     * Load all endpoints by priority
     */ async loadAll(options = {}) {
        const { onProgress = null, parallel = true } = options;
        if (onProgress) {
            this.progressCallbacks.push(onProgress);
        }
        console.log('🚀 Starting professional data loading system...');
        const startTime = performance.now();
        // Group endpoints by priority
        const priorityGroups = {
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM]: [],
            [__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW]: []
        };
        Object.entries(ENDPOINTS).forEach(([key, endpoint])=>{
            priorityGroups[endpoint.priority].push({
                key,
                endpoint
            });
        });
        const results = {
            critical: [],
            high: [],
            medium: [],
            low: []
        };
        // Load Priority 1 (CRITICAL) - Wait for completion
        console.log('🎯 Loading CRITICAL data (Priority 1)...');
        results.critical = await this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL], parallel);
        // Load Priority 2 (HIGH) - Wait for completion
        console.log('📦 Loading HIGH priority data (Priority 2)...');
        results.high = await this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].HIGH], parallel);
        // Load Priority 3 (MEDIUM) - Parallel, don't wait
        console.log('🌐 Loading MEDIUM priority data (Priority 3)...');
        this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].MEDIUM], parallel).then((res)=>{
            results.medium = res;
            console.log('✅ MEDIUM priority data loaded');
        });
        // Load Priority 4 (LOW) - Background, when idle
        if ('requestIdleCallback' in window) {
            requestIdleCallback(()=>{
                console.log('⏱️ Loading LOW priority data (Priority 4) when idle...');
                this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW], parallel).then((res)=>{
                    results.low = res;
                    console.log('✅ LOW priority data loaded');
                });
            });
        } else {
            setTimeout(()=>{
                console.log('⏱️ Loading LOW priority data (Priority 4)...');
                this.loadBatch(priorityGroups[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].LOW], parallel).then((res)=>{
                    results.low = res;
                    console.log('✅ LOW priority data loaded');
                });
            }, 2000);
        }
        const duration = performance.now() - startTime;
        console.log(`✨ Essential data loaded in ${Math.round(duration)}ms`);
        // Log statistics
        this.logStatistics(results);
        return results;
    }
    /**
     * Load batch of endpoints
     */ async loadBatch(endpoints, parallel = true) {
        if (parallel) {
            return await Promise.allSettled(endpoints.map(({ key, endpoint })=>this.loadEndpoint(key, endpoint))).then((results)=>results.map((r)=>r.status === 'fulfilled' ? r.value : r.reason));
        } else {
            const results = [];
            for (const { key, endpoint } of endpoints){
                const result = await this.loadEndpoint(key, endpoint);
                results.push(result);
            }
            return results;
        }
    }
    /**
     * Notify progress
     */ notifyProgress() {
        const progress = this.loadedEndpoints / this.totalEndpoints * 100;
        this.progressCallbacks.forEach((callback)=>{
            callback({
                loaded: this.loadedEndpoints,
                total: this.totalEndpoints,
                percentage: Math.round(progress)
            });
        });
    }
    /**
     * Log statistics
     */ logStatistics(results) {
        const stats = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].getStats();
        console.log('📊 Loading Statistics:');
        console.log('├─ Total Endpoints:', this.totalEndpoints);
        console.log('├─ Successfully Loaded:', this.loadedEndpoints);
        console.log('├─ Cache Hit Rate:', `${stats.performance.hitRate.toFixed(1)}%`);
        console.log('├─ Total Cache Size:', stats.totalSize);
        console.log('├─ Memory Entries:', stats.memoryEntries);
        console.log('└─ Storage Entries:', stats.storageEntries);
    }
    /**
     * Reload specific endpoint
     */ async reload(endpointKey, forceRefresh = false) {
        const endpoint = ENDPOINTS[endpointKey];
        if (!endpoint) {
            console.error(`Unknown endpoint: ${endpointKey}`);
            return null;
        }
        if (forceRefresh) {
            const cacheKey = `endpoint_${endpoint.url}`;
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].delete(cacheKey);
        }
        return await this.loadEndpoint(endpointKey, endpoint);
    }
    /**
     * Reload all endpoints with specific tags
     */ async reloadByTags(tags, forceRefresh = false) {
        if (forceRefresh) {
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cacheManager"].invalidateByTags(tags);
        }
        const matchingEndpoints = Object.entries(ENDPOINTS).filter(([_, endpoint])=>endpoint.tags.some((tag)=>tags.includes(tag)));
        const results = await Promise.allSettled(matchingEndpoints.map(([key, endpoint])=>this.loadEndpoint(key, endpoint)));
        return results.map((r)=>r.status === 'fulfilled' ? r.value : r.reason);
    }
    /**
     * Get loading state
     */ getLoadingState(key) {
        return this.loadingState.get(key) || 'idle';
    }
    /**
     * Check if all critical data is loaded
     */ isCriticalDataLoaded() {
        const criticalEndpoints = Object.entries(ENDPOINTS).filter(([_, endpoint])=>endpoint.priority === __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cacheManager$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Priority"].CRITICAL).map(([key, _])=>key);
        return criticalEndpoints.every((key)=>this.loadingState.get(key) === 'success');
    }
}
const dataLoader = new DataLoader();
const loadAllData = (options)=>dataLoader.loadAll(options);
const reloadEndpoint = (key, force)=>dataLoader.reload(key, force);
const reloadByTags = (tags, force)=>dataLoader.reloadByTags(tags, force);
const isCriticalDataLoaded = ()=>dataLoader.isCriticalDataLoaded();
// Make available globally for debugging
if ("TURBOPACK compile-time truthy", 1) {
    window.dataLoader = {
        loadAll: loadAllData,
        reload: reloadEndpoint,
        reloadByTags,
        instance: dataLoader,
        endpoints: ENDPOINTS
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
    let rawBaseURL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000/api';
    if (!rawBaseURL.endsWith('/api') && !rawBaseURL.includes('/api/')) {
        rawBaseURL = rawBaseURL.replace(/\/+$/, '') + '/api';
    }
    const baseURL = rawBaseURL.replace(/\/+$/, '');
    console.log('🚀 Starting comprehensive data prefetch from:', baseURL);
    // Prefetch and cache ALL data with unlimited cache time
    const endpoints = [
        // Core data
        {
            url: `${baseURL}/categories`,
            key: 'categories',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/banners`,
            key: 'banners',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/featured`,
            key: 'featured',
            cacheTTL: Infinity
        },
        // All category entries (unified endpoint)
        {
            url: `${baseURL}/categories/entries/all?status=active`,
            key: 'all-entries',
            cacheTTL: Infinity
        },
        // All service-specific endpoints
        {
            url: `${baseURL}/hospitals`,
            key: 'hospitals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/hotels`,
            key: 'hotels',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/restaurants`,
            key: 'restaurants',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/bus-services`,
            key: 'bus-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/train-services`,
            key: 'train-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/blood-services`,
            key: 'blood-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/courier-services`,
            key: 'courier-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/fire-services`,
            key: 'fire-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/police-stations`,
            key: 'police-stations',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/diagnostic-centers`,
            key: 'diagnostic-centers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/teachers`,
            key: 'teachers',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/jobs`,
            key: 'jobs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/properties`,
            key: 'properties',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/house-rentals`,
            key: 'house-rentals',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/market-rates`,
            key: 'market-rates',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/tourist-places`,
            key: 'tourist-places',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/entrepreneurs`,
            key: 'entrepreneurs',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/municipal-services`,
            key: 'municipal-services',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/electricity-offices`,
            key: 'electricity-offices',
            cacheTTL: Infinity
        },
        {
            url: `${baseURL}/products`,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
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
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [currentSlide, setCurrentSlide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [bannerData, setBannerData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [searchResults, setSearchResults] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [allSearchableData, setAllSearchableData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isSearching, setIsSearching] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showDropdown, setShowDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const searchRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
    // Fetch banners
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const fetchBanners = {
                "Banner.useEffect.fetchBanners": async ()=>{
                    try {
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(`${apiBaseUrl}/api/banners`);
                        if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
                            const activeBanners = data.data.filter({
                                "Banner.useEffect.fetchBanners.activeBanners": (b)=>b.status === 'active'
                            }["Banner.useEffect.fetchBanners.activeBanners"]);
                            if (activeBanners.length > 0) {
                                setBannerData(activeBanners);
                            }
                        }
                    } catch (error) {
                        console.warn('Banner fetch notice:', error.message);
                    }
                }
            }["Banner.useEffect.fetchBanners"];
            fetchBanners();
        }
    }["Banner.useEffect"], [
        apiBaseUrl
    ]);
    // Pre-fetch searchable data across categories
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const loadSearchIndex = {
                "Banner.useEffect.loadSearchIndex": async ()=>{
                    try {
                        const endpoints = [
                            {
                                url: '/api/categories',
                                type: 'ক্যাটাগরি'
                            },
                            {
                                url: '/api/doctors',
                                type: 'ডাক্তার'
                            },
                            {
                                url: '/api/hospitals',
                                type: 'হাসপাতাল'
                            },
                            {
                                url: '/api/bus-services',
                                type: 'বাস সার্ভিস'
                            },
                            {
                                url: '/api/train-services',
                                type: 'ট্রেন সার্ভিস'
                            },
                            {
                                url: '/api/market-rates',
                                type: 'বাজার দর'
                            },
                            {
                                url: '/api/tourist-places',
                                type: 'পর্যটন স্থান'
                            },
                            {
                                url: '/api/house-rentals',
                                type: 'বাড়ি ভাড়া'
                            },
                            {
                                url: '/api/fire-services',
                                type: 'ফায়ার সার্ভিস'
                            },
                            {
                                url: '/api/jobs',
                                type: 'চাকরি'
                            },
                            {
                                url: '/api/products',
                                type: 'পণ্য'
                            },
                            {
                                url: '/api/police-stations',
                                type: 'থানা'
                            },
                            {
                                url: '/api/courier-services',
                                type: 'কুরিয়ার সার্ভিস'
                            },
                            {
                                url: '/api/electricity-offices',
                                type: 'বিদ্যুৎ অফিস'
                            },
                            {
                                url: '/api/teachers',
                                type: 'শিক্ষক'
                            },
                            {
                                url: '/api/properties',
                                type: 'সম্পত্তি'
                            }
                        ];
                        const results = await Promise.all(endpoints.map({
                            "Banner.useEffect.loadSearchIndex": async (ep)=>{
                                try {
                                    const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(`${apiBaseUrl}${ep.url}`);
                                    if (res && res.success && Array.isArray(res.data)) {
                                        return res.data.map({
                                            "Banner.useEffect.loadSearchIndex": (item)=>({
                                                    _id: item._id,
                                                    name: item.name || item.hospitalName || item.stationName || item.productName || item.jobTitle || item.busServiceName || item.trainName || item.title || item.officeName || item.companyName || item.entrepreneurName || '',
                                                    subText: item.specialization || item.hospitalType || item.designation || item.houseType || item.category || item.address || item.location || '',
                                                    type: ep.type,
                                                    raw: item
                                                })
                                        }["Banner.useEffect.loadSearchIndex"]);
                                    }
                                    return [];
                                } catch (e) {
                                    return [];
                                }
                            }
                        }["Banner.useEffect.loadSearchIndex"]));
                        setAllSearchableData(results.flat().filter({
                            "Banner.useEffect.loadSearchIndex": (item)=>item.name
                        }["Banner.useEffect.loadSearchIndex"]));
                    } catch (err) {
                        console.warn('Search index load error:', err);
                    }
                }
            }["Banner.useEffect.loadSearchIndex"];
            loadSearchIndex();
        }
    }["Banner.useEffect"], [
        apiBaseUrl
    ]);
    // Handle outside click to close dropdown
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Banner.useEffect": ()=>{
            const handleClickOutside = {
                "Banner.useEffect.handleClickOutside": (e)=>{
                    if (searchRef.current && !searchRef.current.contains(e.target)) {
                        setShowDropdown(false);
                    }
                }
            }["Banner.useEffect.handleClickOutside"];
            document.addEventListener('mousedown', handleClickOutside);
            return ({
                "Banner.useEffect": ()=>document.removeEventListener('mousedown', handleClickOutside)
            })["Banner.useEffect"];
        }
    }["Banner.useEffect"], []);
    // Automatic banner slide timer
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
    // Instant live search handler
    const handleSearchInput = (e)=>{
        const query = e.target.value;
        setSearchQuery(query);
        if (!query.trim()) {
            setSearchResults([]);
            setShowDropdown(false);
            return;
        }
        setIsSearching(true);
        const q = query.toLowerCase().trim();
        const filtered = allSearchableData.filter((item)=>{
            return item.name.toLowerCase().includes(q) || item.subText.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
        }).slice(0, 8); // Limit to top 8 matching results
        setSearchResults(filtered);
        setShowDropdown(true);
        setIsSearching(false);
    };
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        setShowDropdown(false);
        if (searchQuery.trim()) {
            router.push(`/dashboard/entries?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            router.push('/dashboard/entries');
        }
    };
    const handleResultClick = (item)=>{
        setShowDropdown(false);
        if (item.type === 'ক্যাটাগরি') {
            const slug = item.name.toLowerCase().trim().replace(/\s+/g, '-');
            router.push(`/category/${slug}`);
        } else {
            router.push(`/dashboard/entries?search=${encodeURIComponent(item.name)}`);
        }
    };
    const currentBanner = bannerData[currentSlide] || null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full rounded-2xl md:rounded-3xl bg-[#111111] border border-[#E5E7EB] shadow-lg overflow-hidden min-h-[440px] md:min-h-[500px] flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16",
        children: [
            bannerData.length > 0 ? bannerData.map((banner, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: banner.imageUrl || '/wedding/banner.png',
                            alt: banner.title || 'Banner Image',
                            className: "w-full h-full object-cover object-center",
                            onError: (e)=>{
                                e.target.src = '/wedding/banner.png';
                            }
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 171,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 179,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, banner._id || index, true, {
                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                    lineNumber: 165,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 transition-opacity duration-1000 opacity-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/wedding/banner.png",
                        alt: "Banner Background",
                        className: "w-full h-full object-cover object-center",
                        onError: (e)=>{
                            e.target.src = '/logo1.png';
                        }
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 184,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 192,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 183,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 max-w-3xl space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "inline-flex items-center space-x-2 bg-black/40 backdrop-blur-md border border-[#0E7C7B] text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-2 h-2 rounded-full bg-[#0E7C7B]"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 200,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "দিনাজপুর স্মার্ট সিটি"
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 201,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 199,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-md",
                        children: currentBanner?.title || 'নতুনভাবে দেখুন প্রিয় দিনাজপুর'
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 205,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl leading-relaxed font-medium drop-shadow-xs",
                        children: currentBanner?.subtitle || 'প্রিয় শহরের প্রতিটি মুহূর্তকে আরও স্মার্টভাবে উপভোগ করার আধুনিক ডিজিটাল গেটওয়ে'
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 210,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: searchRef,
                        className: "relative max-w-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSearchSubmit,
                                className: "bg-white rounded-2xl p-1.5 sm:p-2 flex items-center gap-2 border border-[#E5E7EB] shadow-xl mt-4 focus-within:border-[#0E7C7B] transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pl-3 text-[#0E7C7B]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-5 h-5",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 219,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                            lineNumber: 218,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 217,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        value: searchQuery,
                                        onChange: handleSearchInput,
                                        onFocus: ()=>searchQuery.trim() && setShowDropdown(true),
                                        placeholder: "সেবা খুঁজুন — হাসপাতাল, বাস, বাজার দর...",
                                        className: "w-full text-[#111111] placeholder-[#6B7280] bg-transparent px-2 py-2 text-sm sm:text-base focus:outline-none font-medium"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 222,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "px-6 py-2.5 rounded-xl bg-[#0E7C7B] hover:opacity-90 text-white font-bold text-sm shrink-0 transition-all shadow-xs",
                                        children: "খুঁজুন"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 230,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 216,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            showDropdown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden z-50 text-[#111111]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-3 bg-gray-50 border-b border-[#E5E7EB] flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold text-[#111111]",
                                                children: [
                                                    'খোঁজা হচ্ছে: "',
                                                    searchQuery,
                                                    '"'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 242,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold text-[#0E7C7B]",
                                                children: [
                                                    searchResults.length,
                                                    " টি ফলাফল পাওয়া গেছে"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 245,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 241,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    searchResults.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-h-80 overflow-y-auto divide-y divide-[#E5E7EB]",
                                        children: searchResults.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                onClick: ()=>handleResultClick(item),
                                                className: "p-3.5 hover:bg-teal-50/50 cursor-pointer flex items-center justify-between transition-colors group",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center space-x-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-8 h-8 rounded-lg bg-teal-50 border border-[#0E7C7B]/20 text-[#0E7C7B] flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors",
                                                                children: item.type.charAt(0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                lineNumber: 259,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors",
                                                                        children: item.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                        lineNumber: 263,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    item.subText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-xs text-gray-500 truncate max-w-xs",
                                                                        children: item.subText
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                        lineNumber: 267,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                                lineNumber: 262,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                        lineNumber: 258,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-[#111111] group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors shrink-0",
                                                        children: item.type
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                        lineNumber: 273,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 253,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0)))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 251,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-6 text-center text-gray-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-medium",
                                                children: "কোন সরাসরি এন্ট্রি পাওয়া যায়নি"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 281,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: handleSearchSubmit,
                                                className: "mt-2 text-xs font-bold text-[#0E7C7B] hover:underline",
                                                children: "সকল ডাটাতে বিস্তৃত সার্চ করুন →"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                                lineNumber: 282,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                        lineNumber: 280,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                lineNumber: 240,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 215,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/dashboard/entries",
                            className: "inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl border border-white/40 hover:border-[#0E7C7B] bg-black/30 backdrop-blur-xs text-white hover:bg-[#0E7C7B] font-semibold text-sm transition-all shadow-xs",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "সেবাসমূহ দেখুন"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 300,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                                    lineNumber: 301,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                            lineNumber: 296,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 295,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 197,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 flex items-center justify-center space-x-2 pt-8",
                children: (bannerData.length > 0 ? bannerData : [
                    1,
                    2,
                    3
                ]).map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setCurrentSlide(idx),
                        className: `h-2 rounded-full transition-all duration-300 ${idx === (bannerData.length > 0 ? currentSlide : 1) ? 'w-8 bg-[#0E7C7B]' : 'w-2.5 bg-white/40 hover:bg-white/80'}`,
                        "aria-label": `Slide ${idx + 1}`
                    }, idx, false, {
                        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                        lineNumber: 309,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
                lineNumber: 307,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/HomeMain/Banner/Banner.jsx",
        lineNumber: 161,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Banner, "hLQmef5gPbvGeCflrRwPdvby5NQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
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
        className: "jsx-58038c0c3e9e9b96" + " " + "py-4 sm:py-6 md:py-8 ",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-58038c0c3e9e9b96" + " " + " mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-58038c0c3e9e9b96" + " " + "grid grid-cols-4 lg:grid-cols-8 ",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-58038c0c3e9e9b96" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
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
                                            className: "jsx-58038c0c3e9e9b96" + " " + "w-full h-full flex items-center justify-center text-4xl",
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
                                        className: "jsx-58038c0c3e9e9b96" + " " + "text-sm sm:text-base md:text-lg font-extrabold text-[#111111] group-hover:text-[#0E7C7B] text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Topcategory/Topcategory.jsx",
                                        lineNumber: 107,
                                        columnNumber: 33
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
                id: "58038c0c3e9e9b96",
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
const Featured = ()=>{
    _s();
    const [selectedNews, setSelectedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isModalOpen, setIsModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [featuredNews, setFeaturedNews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Slider state
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isAnimating, setIsAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isPaused, setIsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    /* ── Fetch ── */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            const fetchFeatured = {
                "Featured.useEffect.fetchFeatured": async ()=>{
                    try {
                        setError(null);
                        const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
                        const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(`${apiBaseUrl}/api/featured`);
                        if (data?.success && data?.data) {
                            const items = data.data.filter({
                                "Featured.useEffect.fetchFeatured.items": (i)=>i.status === 'active'
                            }["Featured.useEffect.fetchFeatured.items"]).map({
                                "Featured.useEffect.fetchFeatured.items": (item)=>({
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
                            }["Featured.useEffect.fetchFeatured.items"]);
                            setFeaturedNews(items);
                        } else {
                            setFeaturedNews([]);
                        }
                    } catch (err) {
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
    /* ── Slide logic ── */ const slideTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slideTo]": (index)=>{
            if (isAnimating || featuredNews.length === 0) return;
            setIsAnimating(true);
            setCurrentIndex(index);
            setTimeout({
                "Featured.useCallback[slideTo]": ()=>setIsAnimating(false)
            }["Featured.useCallback[slideTo]"], 600);
        }
    }["Featured.useCallback[slideTo]"], [
        isAnimating,
        featuredNews.length
    ]);
    const slideNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slideNext]": ()=>{
            slideTo((currentIndex + 1) % featuredNews.length);
        }
    }["Featured.useCallback[slideNext]"], [
        currentIndex,
        featuredNews.length,
        slideTo
    ]);
    const slidePrev = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Featured.useCallback[slidePrev]": ()=>{
            slideTo((currentIndex - 1 + featuredNews.length) % featuredNews.length);
        }
    }["Featured.useCallback[slidePrev]"], [
        currentIndex,
        featuredNews.length,
        slideTo
    ]);
    // Auto-play
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            if (featuredNews.length <= 1 || isPaused || isModalOpen) return;
            timerRef.current = setInterval(slideNext, 3500);
            return ({
                "Featured.useEffect": ()=>clearInterval(timerRef.current)
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        featuredNews.length,
        isPaused,
        isModalOpen,
        slideNext
    ]);
    /* ── Modal helpers ── */ const openModal = (news)=>{
        setSelectedNews(news);
        setIsModalOpen(true);
    };
    const closeModal = ()=>{
        setIsModalOpen(false);
        setSelectedNews(null);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
            return ({
                "Featured.useEffect": ()=>{
                    document.body.style.overflow = 'unset';
                }
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Featured.useEffect": ()=>{
            const fn = {
                "Featured.useEffect.fn": (e)=>{
                    if (e.key === 'Escape') closeModal();
                }
            }["Featured.useEffect.fn"];
            if (isModalOpen) window.addEventListener('keydown', fn);
            return ({
                "Featured.useEffect": ()=>window.removeEventListener('keydown', fn)
            })["Featured.useEffect"];
        }
    }["Featured.useEffect"], [
        isModalOpen
    ]);
    /* ── Visible cards: show 4 at a time by duplicating ── */ // We show cards in a fixed 4-column window that slides
    const total = featuredNews.length;
    /* ── Loading skeleton ── */ if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-full bg-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-0",
            children: [
                0,
                1,
                2,
                3
            ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 h-52 bg-gray-100 animate-pulse",
                    style: {
                        animationDelay: `${i * 0.1}s`
                    }
                }, i, false, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 103,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0)))
        }, void 0, false, {
            fileName: "[project]/Components/Home/Featured/Featured.jsx",
            lineNumber: 101,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 100,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    if (error) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center py-14 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-semibold text-[#111111] mb-1",
                children: "তথ্য লোড করতে সমস্যা হয়েছে"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 111,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#6B7280] text-sm",
                children: "দয়া করে পরে আবার চেষ্টা করুন"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 112,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 110,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    if (featuredNews.length === 0) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center py-14 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "font-semibold text-[#111111] mb-1",
                children: "কোন ফিচার পাওয়া যায়নি"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 118,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-[#6B7280] text-sm",
                children: "শীঘ্রই নতুন ফিচার যুক্ত করা হবে"
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 119,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 117,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
    // Build infinite-loop visible window: always show 4 cards (or fewer if total < 4)
    const visibleCount = Math.min(4, total);
    const getCard = (offset)=>featuredNews[(currentIndex + offset) % total];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "w-full bg-white overflow-hidden relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full",
                onMouseEnter: ()=>setIsPaused(true),
                onMouseLeave: ()=>setIsPaused(false),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex w-full",
                        children: Array.from({
                            length: visibleCount
                        }).map((_, slot)=>{
                            const news = getCard(slot);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "feat-card-slot",
                                style: {
                                    flex: `0 0 ${100 / visibleCount}%`,
                                    maxWidth: `${100 / visibleCount}%`,
                                    animation: 'featSlideIn 0.55s cubic-bezier(0.22,1,0.36,1) both',
                                    animationDelay: `${slot * 60}ms`
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>openModal(news),
                                    className: "feat-card group relative w-full h-52 md:h-60 lg:h-64 overflow-hidden border-none p-0 bg-transparent cursor-pointer text-left block",
                                    "aria-label": `বিস্তারিত দেখুন: ${news.title}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: news.image || '/logo1.png',
                                            alt: news.title,
                                            className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110",
                                            loading: slot === 0 ? 'eager' : 'lazy',
                                            onError: (e)=>{
                                                e.target.src = '/logo1.png';
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 157,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-400 group-hover:opacity-95"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 166,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 left-0 h-[3px] bg-[#0E7C7B] w-0 group-hover:w-full transition-all duration-500 ease-out"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 169,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-[10%] right-0 w-px h-[80%] bg-white/15"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 172,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 flex flex-col justify-end p-4 md:p-5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex self-start items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white mb-2.5",
                                                    children: news.category
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 177,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-white font-bold text-sm md:text-[15px] leading-snug line-clamp-2 mb-3 drop-shadow-sm",
                                                    children: news.title
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 182,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-white/60 text-[11px] truncate",
                                                            children: news.date
                                                        }, void 0, false, {
                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                            lineNumber: 188,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "feat-read-pill flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold text-white bg-white/15 border border-white/25 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#0E7C7B] group-hover:border-[#0E7C7B]",
                                                            children: [
                                                                "বিস্তারিত",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                    className: "w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5",
                                                                    fill: "none",
                                                                    stroke: "currentColor",
                                                                    viewBox: "0 0 24 24",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        strokeLinecap: "round",
                                                                        strokeLinejoin: "round",
                                                                        strokeWidth: "2.5",
                                                                        d: "M17 8l4 4m0 0l-4 4m4-4H3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                        lineNumber: 192,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                            lineNumber: 189,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 187,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 175,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 151,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, `${currentIndex}-${slot}`, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 141,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 137,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    total > visibleCount && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: slidePrev,
                                "aria-label": "আগের স্লাইড",
                                className: "feat-nav-btn absolute left-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2.5",
                                        d: "M15 19l-7-7 7-7"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 212,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 211,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 206,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: slideNext,
                                "aria-label": "পরের স্লাইড",
                                className: "feat-nav-btn absolute right-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: "2.5",
                                        d: "M9 5l7 7-7 7"
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 221,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 220,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 215,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 131,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            total > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-1.5 py-2.5",
                children: featuredNews.map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>slideTo(i),
                        "aria-label": `স্লাইড ${i + 1}`,
                        className: `h-1.5 rounded-full transition-all duration-400 ${i === currentIndex ? 'w-6 bg-[#0E7C7B]' : 'w-1.5 bg-[#E5E7EB] hover:bg-[#6B7280]'}`
                    }, i, false, {
                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                        lineNumber: 232,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 230,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            !isPaused && !isModalOpen && total > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-px w-full bg-[#E5E7EB] overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full bg-[#0E7C7B]",
                    style: {
                        animation: 'featProgress 3.5s linear forwards'
                    }
                }, currentIndex, false, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 249,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 248,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            isModalOpen && selectedNews && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onClick: closeModal,
                className: "fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-[6px]",
                style: {
                    animation: 'featFadeIn 0.2s ease'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: (e)=>e.stopPropagation(),
                    className: "relative bg-white rounded-2xl w-full max-w-[540px] max-h-[92vh] overflow-y-auto shadow-2xl",
                    style: {
                        animation: 'featModalUp 0.32s cubic-bezier(0.34,1.2,0.64,1)'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1 w-full bg-[#0E7C7B] rounded-t-2xl"
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 270,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: closeModal,
                            "aria-label": "বন্ধ করুন",
                            className: "absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-[#E5E7EB] bg-white text-[#111111] hover:bg-[#0E7C7B] hover:text-white hover:border-[#0E7C7B] transition-all duration-200 cursor-pointer",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-4 h-4",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    strokeWidth: "2.5",
                                    d: "M6 18L18 6M6 6l12 12"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 279,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                lineNumber: 278,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 273,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative h-52 md:h-60 bg-gray-100 overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: selectedNews.image || '/logo1.png',
                                    alt: selectedNews.title,
                                    fill: true,
                                    className: "object-cover",
                                    unoptimized: true,
                                    onError: (e)=>{
                                        e.target.src = '/logo1.png';
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 285,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 293,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute bottom-3 left-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white",
                                        children: selectedNews.category
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                        lineNumber: 295,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 294,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 284,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-3.5 h-3.5 text-[#0E7C7B]",
                                            fill: "none",
                                            stroke: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: "2",
                                                d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                            }, void 0, false, {
                                                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                lineNumber: 306,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 305,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#6B7280] text-[13px]",
                                            children: selectedNews.date
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 308,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 304,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[#111111] font-bold text-lg md:text-xl leading-snug mb-4",
                                    children: selectedNews.title
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 312,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-px bg-[#E5E7EB] mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 317,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[#374151] text-[15px] leading-relaxed mb-7",
                                    children: selectedNews.description
                                }, void 0, false, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 320,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-end gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: closeModal,
                                            className: "px-5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] text-sm font-medium hover:border-[#111111] hover:text-[#111111] transition-all duration-200 cursor-pointer",
                                            children: "বন্ধ করুন"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 326,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: selectedNews.link,
                                            onClick: closeModal,
                                            className: "inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0E7C7B] text-white text-sm font-semibold hover:bg-[#0a6665] transition-colors duration-200 no-underline",
                                            children: [
                                                "সম্পূর্ণ পড়ুন",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-3.5 h-3.5",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: "2.5",
                                                        d: "M17 8l4 4m0 0l-4 4m4-4H3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                        lineNumber: 339,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                                    lineNumber: 338,
                                                    columnNumber: 37
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                            lineNumber: 332,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                                    lineNumber: 325,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Components/Home/Featured/Featured.jsx",
                            lineNumber: 302,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Components/Home/Featured/Featured.jsx",
                    lineNumber: 264,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 259,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
                .feat-card-slot:hover .feat-nav-btn,
                .feat-card-slot:hover ~ .feat-nav-btn {
                    opacity: 1;
                }
                /* Nav arrows reveal on section hover */
                section:hover .feat-nav-btn {
                    opacity: 1 !important;
                }

                @keyframes featSlideIn {
                    from {
                        opacity: 0;
                        transform: translateX(32px);
                        filter: blur(2px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                        filter: blur(0px);
                    }
                }

                @keyframes featProgress {
                    from { width: 0%; }
                    to   { width: 100%; }
                }

                @keyframes featFadeIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }

                @keyframes featModalUp {
                    from { opacity: 0; transform: translateY(28px) scale(0.96); }
                    to   { opacity: 1; transform: translateY(0)     scale(1);   }
                }

                /* Responsive card height */
                @media (max-width: 640px) {
                    .feat-card-slot {
                        flex: 0 0 50% !important;
                        max-width: 50% !important;
                    }
                    .feat-card {
                        height: 11rem !important;
                    }
                }
            `
            }, void 0, false, {
                fileName: "[project]/Components/Home/Featured/Featured.jsx",
                lineNumber: 349,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Components/Home/Featured/Featured.jsx",
        lineNumber: 128,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Featured, "ygeZO/gnaS8S0IoVVYL9hWVcJk0=");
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
                className: "container mx-auto ",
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
        className: "jsx-58038c0c3e9e9b96" + " " + "py-4 sm:py-6 md:py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-58038c0c3e9e9b96" + " " + "container mx-auto ",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-58038c0c3e9e9b96" + " " + "grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5",
                    children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/category/${getCategorySlug(category.name)}`,
                            className: "group block",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-58038c0c3e9e9b96" + " " + "relative flex flex-col items-center justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center",
                                        children: getCategoryIcon(category) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: getCategoryIcon(category),
                                            alt: category.name,
                                            width: 80,
                                            height: 80,
                                            className: "w-full h-full object-contain",
                                            unoptimized: true
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 88,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-58038c0c3e9e9b96" + " " + "w-full h-full flex items-center justify-center text-4xl",
                                            children: "📂"
                                        }, void 0, false, {
                                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                            lineNumber: 97,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 86,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "jsx-58038c0c3e9e9b96" + " " + "text-sm sm:text-base md:text-lg font-extrabold text-[#111111] group-hover:text-[#0E7C7B] text-center transition-colors duration-300 leading-snug px-1",
                                        children: category.name
                                    }, void 0, false, {
                                        fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                        lineNumber: 104,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                                lineNumber: 84,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, category._id, false, {
                            fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                            lineNumber: 78,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                    lineNumber: 76,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Components/Home/Allcategory/Allcategory.jsx",
                lineNumber: 74,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "58038c0c3e9e9b96",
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

//# sourceMappingURL=_54037b86._.js.map