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
const API_CONFIG = {
    baseURL: ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000',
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
        const url = `${API_CONFIG.baseURL}${endpoint.url}`;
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
"[project]/app/dashboard/categories/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sweetalert2/dist/sweetalert2.all.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/cache.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const apiBaseUrl = ("TURBOPACK compile-time value", "http://localhost:5000") || 'https://dinajpur2.vercel.app';
const CategoriesPage = ()=>{
    _s();
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [entries, setEntries] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [uploading, setUploading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('categories');
    const [editingCategory, setEditingCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingEntry, setEditingEntry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedSubcategory, setSelectedSubcategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [categoryForm, setCategoryForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        icon: '',
        subcategories: [],
        displayIn: 'allcategory',
        status: 'active'
    });
    const [entryForm, setEntryForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        categoryId: '',
        categoryName: '',
        subcategoryName: '',
        name: '',
        image: null,
        designation: '',
        qualification: '',
        address: '',
        phone: '',
        email: '',
        description: '',
        status: 'active',
        // Entry type flags
        isMarketRate: false,
        isTouristPlace: false,
        isHouseRental: false,
        isFireService: false,
        isHospital: false,
        isBusService: false,
        isJob: false,
        isEntrepreneur: false,
        isProperty: false,
        isElectricityOffice: false,
        isTrainService: false,
        isCourierService: false,
        isDiagnosticCenter: false,
        isTeacher: false,
        isMunicipalService: false,
        isBloodService: false,
        isPoliceStation: false,
        isHotel: false,
        isRestaurant: false,
        isProduct: false
    });
    const [imagePreview, setImagePreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [categoryIconPreview, setCategoryIconPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [categoryIconFile, setCategoryIconFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [newSubcategory, setNewSubcategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [subcategoryIconFile, setSubcategoryIconFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [subcategoryIconPreview, setSubcategoryIconPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingSubcategoryIndex, setEditingSubcategoryIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cacheStats, setCacheStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategoriesPage.useEffect": ()=>{
            // Log API base URL on mount
            console.log('🌐 API Base URL:', apiBaseUrl);
            console.log('🔧 Environment:', ("TURBOPACK compile-time value", "development"));
            console.log('📝 NEXT_PUBLIC_API_URL:', ("TURBOPACK compile-time value", "http://localhost:5000"));
            // Add debugging utilities to window object
            if ("TURBOPACK compile-time truthy", 1) {
                // Store API URL for console debugging
                window.DEBUG_API_URL = apiBaseUrl;
                // Simple fetch test
                window.testFetch = ({
                    "CategoriesPage.useEffect": async (url = apiBaseUrl + '/api/categories')=>{
                        console.log('🧪 Testing fetch to:', url);
                        try {
                            const response = await fetch(url, {
                                method: 'GET',
                                mode: 'cors',
                                cache: 'no-cache'
                            });
                            console.log('✅ Fetch successful:', response.status, response.ok);
                            const data = await response.json();
                            console.log('📦 Data:', data);
                            return data;
                        } catch (error) {
                            console.error('❌ Fetch failed:', error);
                            return error;
                        }
                    }
                })["CategoriesPage.useEffect"];
                window.debugDeleteAPI = ({
                    "CategoriesPage.useEffect": async (entryId, entryType = 'tourist-places')=>{
                        const endpoints = {
                            'tourist-places': '/api/tourist-places/',
                            'market-rates': '/api/market-rates/',
                            'house-rentals': '/api/house-rentals/',
                            'fire-services': '/api/fire-services/',
                            'hospitals': '/api/hospitals/',
                            'bus-services': '/api/bus-services/',
                            'jobs': '/api/jobs/',
                            'entrepreneurs': '/api/entrepreneurs/',
                            'properties': '/api/properties/',
                            'electricity-offices': '/api/electricity-offices/',
                            'train-services': '/api/train-services/',
                            'courier-services': '/api/courier-services/',
                            'diagnostic-centers': '/api/diagnostic-centers/',
                            'teachers': '/api/teachers/',
                            'municipal-services': '/api/municipal-services/',
                            'blood-services': '/api/blood-services/',
                            'police-stations': '/api/police-stations/',
                            'hotels': '/api/hotels/',
                            'restaurants': '/api/restaurants/',
                            'products': '/api/products/',
                            'entries': '/api/categories/entries/'
                        };
                        const endpoint = endpoints[entryType] || endpoints['entries'];
                        const url = apiBaseUrl + endpoint + entryId;
                        console.log('🧪 Testing DELETE to:', url);
                        try {
                            const response = await fetch(url, {
                                method: 'DELETE',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Cache-Control': 'no-cache',
                                    'Pragma': 'no-cache'
                                },
                                credentials: 'omit',
                                mode: 'cors'
                            });
                            console.log('✅ Response:', {
                                ok: response.ok,
                                status: response.status,
                                statusText: response.statusText
                            });
                            const data = await response.json();
                            console.log('📦 Response data:', data);
                            return {
                                response,
                                data
                            };
                        } catch (error) {
                            console.error('❌ Fetch failed:', error);
                            return {
                                error
                            };
                        }
                    }
                })["CategoriesPage.useEffect"];
                console.log('🧪 Debug utility loaded! Use window.debugDeleteAPI(entryId, entryType) in console');
                console.log('   Example: window.debugDeleteAPI("673f...", "tourist-places")');
            }
        }
    }["CategoriesPage.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategoriesPage.useEffect": ()=>{
            // Update cache stats periodically
            const updateCacheStats = {
                "CategoriesPage.useEffect.updateCacheStats": ()=>{
                    const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCacheStats"])();
                    setCacheStats(stats);
                }
            }["CategoriesPage.useEffect.updateCacheStats"];
            updateCacheStats();
            const interval = setInterval(updateCacheStats, 30000); // Update every 30 seconds
            return ({
                "CategoriesPage.useEffect": ()=>clearInterval(interval)
            })["CategoriesPage.useEffect"];
        }
    }["CategoriesPage.useEffect"], []);
    // Predefined categories with subcategories
    const predefinedCategories = [
        {
            name: 'ডাক্তার',
            subcategories: [
                'হৃদযন্ত্র বিষয়ক',
                'সার্জারি বিষয়ক',
                'ডেন্টিস্ট্রি',
                'চর্ম ও যৌন রোগ বিষয়ক',
                'ডায়াবেটিস ও হরমোন',
                'নাক, কান ও গলা বিষয়ক',
                'চক্ষু বিষয়ক',
                'লিভার বিষয়ক',
                'ইউরোলজি',
                'গর্ভধারণ বিষয়ক',
                'ঔষধ/খাবার',
                'ল্যাপারো সার্জারি',
                'কার্ডিওনিক বিষয়ক',
                'কিডনি রোগ বিষয়ক',
                'নিউরোলজি বিষয়ক',
                'স্নায়ু রোগ বিষয়ক',
                'পুষ্টি বিষয়ক',
                'ক্যান্সার বিষয়ক',
                'অর্থোপেডিক',
                'ব্যথা বিষয়ক',
                'শিশু রোগ বিষয়ক',
                'ফিজিক্যাল মেডিসিন',
                'ফিজিওথেরাপি',
                'প্লাস্টিক সার্জারি',
                'আচরণ, রক্তচাপ ইত্যাদি বিষয়ক',
                'অ্যানেস্থেসিওলজি',
                'পশু চিকিৎসক'
            ]
        },
        {
            name: 'হাসপাতাল',
            subcategories: []
        },
        {
            name: 'বাস সেবা',
            subcategories: []
        },
        {
            name: 'গাড়ি ভাড়া',
            subcategories: [
                'অ্যাম্বুলেন্স',
                'প্রাইভেট কার',
                'আন্তঃজেলা বাস',
                'পিকআপ',
                'ট্রাক',
                'বাইসাইকেল/মোটরসাইকেল',
                'স্থান ভাড়া'
            ]
        },
        {
            name: 'আজকের বাজার দর',
            subcategories: []
        },
        {
            name: 'দর্শনীয় স্থান',
            subcategories: []
        },
        {
            name: 'বাসা ভাড়া',
            subcategories: []
        },
        {
            name: 'কেনাকাটা',
            subcategories: [
                'নতুন পণ্য',
                'পুরাতন পণ্য'
            ]
        },
        {
            name: 'ফায়ার সার্ভিস',
            subcategories: []
        },
        {
            name: 'রক্ত সেবা',
            subcategories: []
        },
        {
            name: 'মিস্ত্রি সেবা',
            subcategories: [
                'রাজ মিস্ত্রি',
                'কার্পেন্টার মিস্ত্রি',
                'রং মিস্ত্রি',
                'প্লাম্বিং/নলকূপ মিস্ত্রি',
                'স্যানিটারি মিস্ত্রি',
                'টাইলস মিস্ত্রি',
                'গ্রিল মিস্ত্রি',
                'পর্দা মিস্ত্রি',
                'গাড়ী সার্ভিসিং',
                'বাইকের মিস্ত্রি',
                'WiFi টেকনিশিয়ান',
                'এসি সার্ভিসিং',
                'ফ্রিজ সার্ভিসিং',
                'ইলেকট্রিকের মিস্ত্রি',
                'ইলেকট্রিশিয়ান',
                'মোবাইল সার্ভিসিং',
                'কম্পিউটার সার্ভিসিং',
                'CCTV সার্ভিসিং',
                'টিভি সার্ভিসিং',
                'অন্যান্য সার্ভিস'
            ]
        },
        {
            name: 'বিবাহ সেবা',
            subcategories: [
                'ক্যাটারিং সার্ভিস',
                'বাবুর্চি',
                'ফটোগ্রাফার',
                'ইভেন্ট ম্যানেজমেন্ট',
                'কমিউনিটি সেন্টার',
                'ডেকোরেটর',
                'লাইট, সাউন্ড',
                'আলপনা শিল্পী',
                'পার্লার',
                'মেহদি আর্টিস্ট',
                'ব্যান্ড পার্টি'
            ]
        },
        {
            name: 'থানা পুলিশ',
            subcategories: []
        },
        {
            name: 'হোটেল',
            subcategories: []
        },
        {
            name: 'রেস্টুরেন্ট',
            subcategories: []
        },
        {
            name: 'পৌরসেবা',
            subcategories: []
        },
        {
            name: 'শিক্ষা প্রতিষ্ঠান',
            subcategories: [
                'স্কুল',
                'কলেজ',
                'মাদ্রাসা',
                'কোচিং সেন্টার',
                'প্রশিক্ষণ কেন্দ্র'
            ]
        },
        {
            name: 'শিক্ষক তালিকা',
            subcategories: []
        },
        {
            name: 'ডায়াগনস্টিক সেন্টার',
            subcategories: []
        },
        {
            name: 'কুরিয়ার সেবা',
            subcategories: []
        },
        {
            name: 'ট্রেন সেবা',
            subcategories: []
        },
        {
            name: 'বিদ্যুৎ অফিস',
            subcategories: []
        },
        {
            name: 'জরুরি সেবা',
            subcategories: []
        },
        {
            name: 'চাকরি তথ্য',
            subcategories: []
        },
        {
            name: 'উদ্যোক্তা কর্নার',
            subcategories: []
        },
        {
            name: 'ফ্ল্যাট ও জমি',
            subcategories: []
        }
    ];
    // Test API connectivity
    const testAPIConnection = async ()=>{
        try {
            const testUrl = apiBaseUrl + '/api/categories';
            console.log('🔍 Testing API connection to:', testUrl);
            console.log('🌐 Current API Base URL:', apiBaseUrl);
            console.log('📦 Environment:', ("TURBOPACK compile-time value", "development"));
            // Use native fetch to bypass any wrappers
            const nativeFetch = window.fetch.toString().includes('originalFetch') ? window.originalFetch || fetch : fetch;
            // Create a timeout promise
            const timeoutPromise = new Promise((_, reject)=>setTimeout(()=>reject(new Error('Connection timeout')), 10000));
            const fetchPromise = nativeFetch(testUrl, {
                method: 'GET',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                },
                mode: 'cors',
                credentials: 'omit'
            });
            const response = await Promise.race([
                fetchPromise,
                timeoutPromise
            ]);
            console.log('✅ API is reachable:', response.ok, response.status);
            return response.ok;
        } catch (error) {
            console.error('❌ API connection test failed:', error.message);
            console.error('❌ Error details:', error);
            // If API test fails, inform user but don't block the operation
            console.warn('⚠️ Continuing with delete operation despite connection test failure');
            return true; // Return true to allow operation to proceed
        }
    };
    const clearBrowserCache = ()=>{
        // Clear localStorage cache
        if ("TURBOPACK compile-time truthy", 1) {
            try {
                // Clear all cache entries
                for(let i = localStorage.length - 1; i >= 0; i--){
                    const key = localStorage.key(i);
                    if (key && key.startsWith('cache_')) {
                        localStorage.removeItem(key);
                    }
                }
                console.log('Browser cache cleared');
            } catch (e) {
                console.warn('Failed to clear localStorage cache:', e);
            }
        }
    };
    const forceRefreshData = async ()=>{
        clearBrowserCache();
        // Force refresh all data
        await fetchCategories();
        await fetchEntries();
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('রিফ্রেশ!', 'ডেটা রিফ্রেশ হয়েছে!', 'success');
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategoriesPage.useEffect": ()=>{
            if (categories.length > 0) {
                fetchEntries();
            }
        }
    }["CategoriesPage.useEffect"], [
        categories
    ]);
    const fetchCategories = async ()=>{
        try {
            setLoading(true);
            console.log('🔄 Fetching categories...');
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/categories', {
                cacheTTL: Infinity,
                forceRefresh: false
            });
            if (data && data.success) {
                console.log('✅ Categories loaded:', data.data?.length || 0, 'items');
                setCategories(data.data || []);
            } else {
                console.warn('⚠️ Categories fetch failed or returned no data');
            }
        } catch (error) {
            console.error('❌ Error fetching categories:', error);
        } finally{
            setLoading(false);
        }
    };
    const fetchEntries = async ()=>{
        try {
            console.log('🔄 Fetching all entries...');
            // Fetch regular category entries
            const entriesData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/categories/entries/all', {
                cacheTTL: Infinity,
                forceRefresh: false
            });
            let allEntries = [];
            if (entriesData && entriesData.success) {
                allEntries = entriesData.data || [];
                console.log('✅ Regular entries loaded:', allEntries.length, 'items');
            }
            // Fetch raj mistri data
            try {
                const rajData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/raj-mistri', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (rajData && rajData.success && rajData.data) {
                    const mistriCategory = categories.find((cat)=>cat.name === 'মিস্ত্রি সেবা');
                    if (mistriCategory) {
                        const mappedRaj = rajData.data.map((m)=>({
                                _id: m._id || m.id,
                                categoryId: mistriCategory._id,
                                categoryName: 'মিস্ত্রি সেবা',
                                subcategoryName: 'রাজ মিস্ত্রি',
                                name: m.name,
                                image: m.photo || null,
                                description: m.description || '',
                                phone: m.phone || '',
                                address: m.address || m.upazila || '',
                                designation: `${m.experienceYears ? m.experienceYears + ' বছরের অভিজ্ঞতা' : 'রাজ মিস্ত্রি'}`,
                                qualification: m.specialties ? m.specialties.join(', ') : '',
                                status: m.status === 'approved' ? 'active' : m.status || 'active'
                            }));
                        allEntries = [
                            ...allEntries,
                            ...mappedRaj
                        ];
                    }
                }
            } catch (rajErr) {
                console.error('Error fetching raj mistri:', rajErr);
            }
            // Fetch market rates data
            try {
                const marketData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/market-rates', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (marketData && marketData.success && marketData.data) {
                    if (marketData.success && marketData.data) {
                        // Find "আজকের বাজার দর" category
                        const marketCategory = categories.find((cat)=>cat.name === 'আজকের বাজার দর');
                        if (marketCategory) {
                            // Convert market rates to entry format
                            const marketEntries = marketData.data.map((rate)=>({
                                    _id: rate._id,
                                    categoryId: marketCategory._id,
                                    categoryName: 'আজকের বাজার দর',
                                    subcategoryName: rate.category || '',
                                    name: rate.productName,
                                    image: rate.images && rate.images.length > 0 ? rate.images[0] : null,
                                    description: rate.description || '',
                                    phone: rate.marketName || '',
                                    address: rate.location || '',
                                    email: `৳ ${parseFloat(rate.price).toFixed(2)}/${rate.unit}`,
                                    designation: rate.previousPrice ? `পূর্বের দাম: ৳ ${parseFloat(rate.previousPrice).toFixed(2)}` : '',
                                    status: rate.status || 'active',
                                    isMarketRate: true,
                                    originalData: rate
                                }));
                            allEntries = [
                                ...allEntries,
                                ...marketEntries
                            ];
                        }
                    }
                }
            } catch (marketError) {
                console.error('Error fetching market rates:', marketError);
            }
            // Fetch tourist places data
            try {
                const touristData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/tourist-places', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (touristData && touristData.success && touristData.data) {
                    if (touristData.success && touristData.data) {
                        // Find "দর্শনীয় স্থান" category
                        const touristCategory = categories.find((cat)=>cat.name === 'দর্শনীয় স্থান');
                        if (touristCategory) {
                            // Convert tourist places to entry format
                            const touristEntries = touristData.data.map((place)=>({
                                    _id: place._id,
                                    categoryId: touristCategory._id,
                                    categoryName: 'দর্শনীয় স্থান',
                                    subcategoryName: '',
                                    name: place.name,
                                    image: place.images && place.images.length > 0 ? place.images[0] : null,
                                    description: place.description || '',
                                    phone: place.phone || '',
                                    address: place.address || place.location || '',
                                    email: place.email || '',
                                    designation: place.entryFee ? `প্রবেশ মূল্য: ${place.entryFee}` : '',
                                    qualification: place.openingHours ? `সময়: ${place.openingHours}` : '',
                                    status: place.status || 'active',
                                    isTouristPlace: true,
                                    originalData: place
                                }));
                            allEntries = [
                                ...allEntries,
                                ...touristEntries
                            ];
                        }
                    }
                }
            } catch (touristError) {
                console.error('Error fetching tourist places:', touristError);
            }
            // Fetch house rentals data
            try {
                const houseData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/house-rentals', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (houseData && houseData.success && houseData.data) {
                    if (houseData.success && houseData.data) {
                        // Find "বাসা ভাড়া" category
                        const houseCategory = categories.find((cat)=>cat.name === 'বাসা ভাড়া');
                        if (houseCategory) {
                            // Convert house rentals to entry format
                            const houseEntries = houseData.data.map((rental)=>({
                                    _id: rental._id,
                                    categoryId: houseCategory._id,
                                    categoryName: 'বাসা ভাড়া',
                                    subcategoryName: rental.houseType || '',
                                    name: `${rental.houseType} - ${rental.location}`,
                                    image: rental.images && rental.images.length > 0 ? rental.images[0] : null,
                                    description: rental.description || '',
                                    phone: rental.phone || '',
                                    address: rental.address || rental.location || '',
                                    email: `৳ ${rental.rentAmount ? rental.rentAmount.toLocaleString() : '0'}/মাস`,
                                    designation: rental.sizeArea ? `আয়তন: ${rental.sizeArea}` : '',
                                    qualification: rental.bedrooms ? `${rental.bedrooms} বেডরুম${rental.bathrooms ? `, ${rental.bathrooms} বাথরুম` : ''}` : '',
                                    status: rental.status || 'active',
                                    isHouseRental: true,
                                    originalData: rental
                                }));
                            allEntries = [
                                ...allEntries,
                                ...houseEntries
                            ];
                        }
                    }
                }
            } catch (houseError) {
                console.error('Error fetching house rentals:', houseError);
            }
            // Fetch fire services data
            try {
                const fireData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/fire-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (fireData && fireData.success && fireData.data) {
                    if (fireData.success && fireData.data) {
                        // Find "ফায়ার সার্ভিস" category
                        const fireCategory = categories.find((cat)=>cat.name === 'ফায়ার সার্ভিস');
                        if (fireCategory) {
                            // Convert fire services to entry format
                            const fireEntries = fireData.data.map((service)=>({
                                    _id: service._id,
                                    categoryId: fireCategory._id,
                                    categoryName: 'ফায়ার সার্ভিস',
                                    subcategoryName: service.stationType || '',
                                    name: service.stationName,
                                    image: service.images && service.images.length > 0 ? service.images[0] : null,
                                    description: service.description || '',
                                    phone: service.emergencyNumber || '',
                                    address: service.address || service.location || '',
                                    email: service.email || '',
                                    designation: service.chiefOfficer ? `প্রধান: ${service.chiefOfficer}` : '',
                                    qualification: service.operatingHours ? `সেবা সময়: ${service.operatingHours}` : '',
                                    status: service.status || 'active',
                                    isFireService: true,
                                    originalData: service
                                }));
                            allEntries = [
                                ...allEntries,
                                ...fireEntries
                            ];
                        }
                    }
                }
            } catch (fireError) {
                console.error('Error fetching fire services:', fireError);
            }
            // Fetch hospitals data
            try {
                const hospitalData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/hospitals', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (hospitalData && hospitalData.success && hospitalData.data) {
                    if (hospitalData.success && hospitalData.data) {
                        // Find "হাসপাতাল" category
                        const hospitalCategory = categories.find((cat)=>cat.name === 'হাসপাতাল');
                        if (hospitalCategory) {
                            // Convert hospitals to entry format
                            const hospitalEntries = hospitalData.data.map((hospital)=>({
                                    _id: hospital._id,
                                    categoryId: hospitalCategory._id,
                                    categoryName: 'হাসপাতাল',
                                    subcategoryName: hospital.hospitalType || '',
                                    name: hospital.hospitalName,
                                    image: hospital.images && hospital.images.length > 0 ? hospital.images[0] : null,
                                    description: hospital.description || '',
                                    phone: hospital.emergencyNumber || '',
                                    address: hospital.address || hospital.location || '',
                                    email: hospital.email || '',
                                    designation: hospital.chiefDoctor ? `প্রধান: ${hospital.chiefDoctor}` : '',
                                    qualification: hospital.operatingHours ? `সেবা সময়: ${hospital.operatingHours}` : '',
                                    status: hospital.status || 'active',
                                    isHospital: true,
                                    originalData: hospital
                                }));
                            allEntries = [
                                ...allEntries,
                                ...hospitalEntries
                            ];
                        }
                    }
                }
            } catch (hospitalError) {
                console.error('Error fetching hospitals:', hospitalError);
            }
            // Fetch bus services data
            try {
                const busData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/bus-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (busData && busData.success && busData.data) {
                    if (busData.success && busData.data) {
                        // Find "বাস সেবা" category (with flexible name matching)
                        const busCategory = categories.find((cat)=>cat.name === 'বাস সেবা' || cat.name === 'বাস সার্ভিস');
                        if (busCategory) {
                            // Convert bus services to entry format
                            const busEntries = busData.data.map((bus)=>({
                                    _id: bus._id,
                                    categoryId: busCategory._id,
                                    categoryName: busCategory.name,
                                    subcategoryName: bus.busType || '',
                                    name: bus.busServiceName,
                                    image: bus.images && bus.images.length > 0 ? bus.images[0] : null,
                                    description: bus.description || '',
                                    phone: bus.contactNumber || '',
                                    address: bus.route || '',
                                    email: bus.fare ? `৳ ${bus.fare}` : '',
                                    designation: bus.operatorName ? `পরিচালক: ${bus.operatorName}` : '',
                                    qualification: bus.duration ? `সময়: ${bus.duration}` : '',
                                    status: bus.status || 'active',
                                    isBusService: true,
                                    originalData: bus
                                }));
                            allEntries = [
                                ...allEntries,
                                ...busEntries
                            ];
                        }
                    }
                }
            } catch (busError) {
                console.error('Error fetching bus services:', busError);
            }
            // Fetch jobs data
            try {
                const jobsData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/jobs', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (jobsData && jobsData.success && jobsData.data) {
                    if (jobsData.success && jobsData.data) {
                        // Find "চাকরি তথ্য" category
                        const jobsCategory = categories.find((cat)=>cat.name === 'চাকরি তথ্য');
                        if (jobsCategory) {
                            // Convert jobs to entry format
                            const jobEntries = jobsData.data.map((job)=>({
                                    _id: job._id,
                                    categoryId: jobsCategory._id,
                                    categoryName: 'চাকরি তথ্য',
                                    subcategoryName: job.jobType || '',
                                    name: job.jobTitle,
                                    image: job.images && job.images.length > 0 ? job.images[0] : null,
                                    description: job.description || '',
                                    phone: job.contactPhone || '',
                                    address: job.location || '',
                                    email: job.contactEmail || '',
                                    designation: job.companyName ? `প্রতিষ্ঠান: ${job.companyName}` : '',
                                    qualification: job.education || '',
                                    status: job.status || 'active',
                                    isJob: true,
                                    originalData: job
                                }));
                            allEntries = [
                                ...allEntries,
                                ...jobEntries
                            ];
                        }
                    }
                }
            } catch (jobsError) {
                console.error('Error fetching jobs:', jobsError);
            }
            // Fetch entrepreneurs data
            try {
                const entrepreneursData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/entrepreneurs', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (entrepreneursData && entrepreneursData.success && entrepreneursData.data) {
                    if (entrepreneursData.success && entrepreneursData.data) {
                        // Find "উদ্যোক্তা কর্নার" category
                        const entrepreneursCategory = categories.find((cat)=>cat.name === 'উদ্যোক্তা কর্নার');
                        if (entrepreneursCategory) {
                            // Convert entrepreneurs to entry format
                            const entrepreneurEntries = entrepreneursData.data.map((entrepreneur)=>({
                                    _id: entrepreneur._id,
                                    categoryId: entrepreneursCategory._id,
                                    categoryName: 'উদ্যোক্তা কর্নার',
                                    subcategoryName: entrepreneur.businessType || '',
                                    name: entrepreneur.entrepreneurName,
                                    image: entrepreneur.images && entrepreneur.images.length > 0 ? entrepreneur.images[0] : null,
                                    description: entrepreneur.description || '',
                                    phone: entrepreneur.contactNumber || '',
                                    address: entrepreneur.location || '',
                                    email: entrepreneur.email || '',
                                    designation: entrepreneur.businessName ? `ব্যবসা: ${entrepreneur.businessName}` : '',
                                    qualification: entrepreneur.foundedYear ? `প্রতিষ্ঠা: ${entrepreneur.foundedYear}` : '',
                                    status: entrepreneur.status || 'active',
                                    isEntrepreneur: true,
                                    originalData: entrepreneur
                                }));
                            allEntries = [
                                ...allEntries,
                                ...entrepreneurEntries
                            ];
                        }
                    }
                }
            } catch (entrepreneursError) {
                console.error('Error fetching entrepreneurs:', entrepreneursError);
            }
            // Fetch properties data
            try {
                const propertiesData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/properties', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (propertiesData && propertiesData.success && propertiesData.data) {
                    if (propertiesData.success && propertiesData.data) {
                        // Find "ফ্ল্যাট ও জমি" category
                        const propertiesCategory = categories.find((cat)=>cat.name === 'ফ্ল্যাট ও জমি');
                        if (propertiesCategory) {
                            // Convert properties to entry format
                            const propertyEntries = propertiesData.data.map((property)=>({
                                    _id: property._id,
                                    categoryId: propertiesCategory._id,
                                    categoryName: 'ফ্ল্যাট ও জমি',
                                    subcategoryName: property.propertyType || '',
                                    name: property.title,
                                    image: property.images && property.images.length > 0 ? property.images[0] : null,
                                    description: property.description || '',
                                    phone: property.contactNumber || '',
                                    address: property.location || '',
                                    email: '',
                                    designation: property.price ? `মূল্য: ৳${property.price}` : '',
                                    qualification: property.area ? `আয়তন: ${property.area} ${property.unit}` : '',
                                    status: property.status || 'active',
                                    isProperty: true,
                                    originalData: property
                                }));
                            allEntries = [
                                ...allEntries,
                                ...propertyEntries
                            ];
                        }
                    }
                }
            } catch (propertiesError) {
                console.error('Error fetching properties:', propertiesError);
            }
            // Fetch electricity offices data
            try {
                const electricityData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/electricity-offices', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (electricityData && electricityData.success && electricityData.data) {
                    if (electricityData.success && electricityData.data) {
                        // Find "বিদ্যুৎ অফিস" category
                        const electricityCategory = categories.find((cat)=>cat.name === 'বিদ্যুৎ অফিস');
                        if (electricityCategory) {
                            // Convert electricity offices to entry format
                            const electricityEntries = electricityData.data.map((office)=>({
                                    _id: office._id,
                                    categoryId: electricityCategory._id,
                                    categoryName: 'বিদ্যুৎ অফিস',
                                    subcategoryName: '',
                                    name: office.officeName,
                                    image: office.images && office.images.length > 0 ? office.images[0] : null,
                                    description: office.description || '',
                                    phone: office.contactNumber || '',
                                    address: office.location || '',
                                    email: '',
                                    designation: office.emergencyContact ? `জরুরী: ${office.emergencyContact}` : '',
                                    qualification: office.workingHours || '',
                                    status: office.status || 'active',
                                    isElectricityOffice: true,
                                    originalData: office
                                }));
                            allEntries = [
                                ...allEntries,
                                ...electricityEntries
                            ];
                        }
                    }
                }
            } catch (electricityError) {
                console.error('Error fetching electricity offices:', electricityError);
            }
            // Fetch train services data
            try {
                const trainData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/train-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (trainData && trainData.success && trainData.data) {
                    if (trainData.success && trainData.data) {
                        // Find "ট্রেন সেবা" category
                        const trainCategory = categories.find((cat)=>cat.name === 'ট্রেন সেবা');
                        if (trainCategory) {
                            // Convert train services to entry format
                            const trainEntries = trainData.data.map((train)=>({
                                    _id: train._id,
                                    categoryId: trainCategory._id,
                                    categoryName: 'ট্রেন সেবা',
                                    subcategoryName: train.trainType || '',
                                    name: train.trainName,
                                    image: train.images && train.images.length > 0 ? train.images[0] : null,
                                    description: train.description || '',
                                    phone: train.contactNumber || train.bookingNumber || '',
                                    address: train.route || '',
                                    email: '',
                                    designation: train.trainNumber ? `ট্রেন নং: ${train.trainNumber}` : '',
                                    qualification: train.departureTime && train.arrivalTime ? `${train.departureTime} - ${train.arrivalTime}` : '',
                                    status: train.status || 'active',
                                    isTrainService: true,
                                    originalData: train
                                }));
                            allEntries = [
                                ...allEntries,
                                ...trainEntries
                            ];
                        }
                    }
                }
            } catch (trainError) {
                console.error('Error fetching train services:', trainError);
            }
            // Fetch courier services data
            try {
                const courierData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/courier-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (courierData && courierData.success && courierData.data) {
                    if (courierData.success && courierData.data) {
                        // Find "কুরিয়ার সেবা" category
                        const courierCategory = categories.find((cat)=>cat.name === 'কুরিয়ার সেবা');
                        if (courierCategory) {
                            // Convert courier services to entry format
                            const courierEntries = courierData.data.map((courier)=>({
                                    _id: courier._id,
                                    categoryId: courierCategory._id,
                                    categoryName: 'কুরিয়ার সেবা',
                                    subcategoryName: courier.serviceType || '',
                                    name: courier.companyName,
                                    image: courier.images && courier.images.length > 0 ? courier.images[0] : null,
                                    description: courier.description || '',
                                    phone: courier.contactNumber || courier.trackingNumber || '',
                                    address: courier.deliveryAreas && courier.deliveryAreas.length > 0 ? courier.deliveryAreas.join(', ') : '',
                                    email: '',
                                    designation: courier.deliveryTime ? `ডেলিভারি সময়: ${courier.deliveryTime}` : '',
                                    qualification: courier.pricing || '',
                                    status: courier.status || 'active',
                                    isCourierService: true,
                                    originalData: courier
                                }));
                            allEntries = [
                                ...allEntries,
                                ...courierEntries
                            ];
                        }
                    }
                }
            } catch (courierError) {
                console.error('Error fetching courier services:', courierError);
            }
            // Fetch diagnostic centers data
            try {
                const diagnosticData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/diagnostic-centers', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (diagnosticData && diagnosticData.success && diagnosticData.data) {
                    if (diagnosticData.success && diagnosticData.data) {
                        // Find "ডায়াগনস্টিক সেন্টার" category
                        const diagnosticCategory = categories.find((cat)=>cat.name === 'ডায়াগনস্টিক সেন্টার');
                        if (diagnosticCategory) {
                            // Convert diagnostic centers to entry format
                            const diagnosticEntries = diagnosticData.data.map((center)=>({
                                    _id: center._id,
                                    categoryId: diagnosticCategory._id,
                                    categoryName: 'ডায়াগনস্টিক সেন্টার',
                                    subcategoryName: center.centerType || '',
                                    name: center.centerName,
                                    image: center.images && center.images.length > 0 ? center.images[0] : null,
                                    description: center.description || '',
                                    phone: center.contactNumber || '',
                                    address: center.location || center.address || '',
                                    email: center.email || '',
                                    designation: center.emergencyContact ? `জরুরী: ${center.emergencyContact}` : '',
                                    qualification: center.reportDelivery ? `রিপোর্ট: ${center.reportDelivery}` : '',
                                    status: center.status || 'active',
                                    isDiagnosticCenter: true,
                                    originalData: center
                                }));
                            allEntries = [
                                ...allEntries,
                                ...diagnosticEntries
                            ];
                        }
                    }
                }
            } catch (diagnosticError) {
                console.error('Error fetching diagnostic centers:', diagnosticError);
            }
            // Fetch teachers data
            try {
                const teachersData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/teachers', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (teachersData && teachersData.success && teachersData.data) {
                    if (teachersData.success && teachersData.data) {
                        // Find "শিক্ষক তালিকা" category
                        const teachersCategory = categories.find((cat)=>cat.name === 'শিক্ষক তালিকা');
                        if (teachersCategory) {
                            // Convert teachers to entry format
                            const teacherEntries = teachersData.data.map((teacher)=>({
                                    _id: teacher._id,
                                    categoryId: teachersCategory._id,
                                    categoryName: 'শিক্ষক তালিকা',
                                    subcategoryName: teacher.subject || '',
                                    name: teacher.teacherName,
                                    image: teacher.images && teacher.images.length > 0 ? teacher.images[0] : null,
                                    description: teacher.specializations || '',
                                    phone: teacher.contactNumber || '',
                                    address: teacher.location || '',
                                    email: teacher.email || '',
                                    designation: teacher.institution ? `প্রতিষ্ঠান: ${teacher.institution}` : '',
                                    qualification: teacher.qualification || teacher.teachingLevel || '',
                                    status: teacher.status || 'active',
                                    isTeacher: true,
                                    originalData: teacher
                                }));
                            allEntries = [
                                ...allEntries,
                                ...teacherEntries
                            ];
                        }
                    }
                }
            } catch (teachersError) {
                console.error('Error fetching teachers:', teachersError);
            }
            // Fetch municipal services data
            try {
                const municipalData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/municipal-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (municipalData && municipalData.success && municipalData.data) {
                    if (municipalData.success && municipalData.data) {
                        // Find "পৌরসেবা" or "পৌর-সেবা" or "পৌর সেবা" category
                        const municipalCategory = categories.find((cat)=>cat.name === 'পৌরসেবা' || cat.name === 'পৌর-সেবা' || cat.name === 'পৌর সেবা');
                        if (municipalCategory) {
                            console.log('Found municipal category:', municipalCategory.name, 'with', municipalData.data.length, 'services');
                            // Convert municipal services to entry format
                            const municipalEntries = municipalData.data.map((service)=>({
                                    _id: service._id,
                                    categoryId: municipalCategory._id,
                                    categoryName: municipalCategory.name,
                                    subcategoryName: service.serviceType || '',
                                    name: service.serviceName,
                                    image: service.images && service.images.length > 0 ? service.images[0] : null,
                                    description: service.description || '',
                                    phone: service.contactNumber || '',
                                    address: service.location || service.address || '',
                                    email: service.email || '',
                                    designation: service.department ? `বিভাগ: ${service.department}` : '',
                                    qualification: service.serviceHours ? `সেবার সময়: ${service.serviceHours}` : '',
                                    status: service.status || 'active',
                                    isMunicipalService: true,
                                    originalData: service
                                }));
                            allEntries = [
                                ...allEntries,
                                ...municipalEntries
                            ];
                        } else {
                            console.log('Municipal category not found. Available categories:', categories.map((c)=>c.name));
                        }
                    }
                }
            } catch (municipalError) {
                console.error('Error fetching municipal services:', municipalError);
            }
            // Fetch blood services data
            try {
                const bloodData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/blood-services', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (bloodData && bloodData.success && bloodData.data) {
                    if (bloodData.success && bloodData.data) {
                        // Find "রক্ত সেবা" or "রক্ত-সেবা" category
                        const bloodCategory = categories.find((cat)=>cat.name === 'রক্ত সেবা' || cat.name === 'রক্ত-সেবা');
                        if (bloodCategory) {
                            // Convert blood services to entry format
                            const bloodEntries = bloodData.data.map((service)=>({
                                    _id: service._id,
                                    categoryId: bloodCategory._id,
                                    categoryName: bloodCategory.name,
                                    subcategoryName: service.bloodGroup || '',
                                    name: service.donorName,
                                    image: service.images && service.images.length > 0 ? service.images[0] : null,
                                    description: service.additionalInfo || '',
                                    phone: service.contactNumber || '',
                                    address: service.location || service.address || '',
                                    email: service.email || '',
                                    designation: service.availability ? `প্রাপ্যতা: ${service.availability}` : '',
                                    qualification: service.lastDonation ? `শেষ দান: ${service.lastDonation}` : '',
                                    status: service.status || 'active',
                                    isBloodService: true,
                                    originalData: service
                                }));
                            allEntries = [
                                ...allEntries,
                                ...bloodEntries
                            ];
                        }
                    }
                }
            } catch (bloodError) {
                console.error('Error fetching blood services:', bloodError);
            }
            // Fetch police stations data
            try {
                const policeData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/police-stations', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (policeData && policeData.success && policeData.data) {
                    if (policeData.success && policeData.data) {
                        // Find "থানা পুলিশ" or "থানা-পুলিশ" category
                        const policeCategory = categories.find((cat)=>cat.name === 'থানা পুলিশ' || cat.name === 'থানা-পুলিশ');
                        if (policeCategory) {
                            // Convert police stations to entry format
                            const policeEntries = policeData.data.map((station)=>({
                                    _id: station._id,
                                    categoryId: policeCategory._id,
                                    categoryName: policeCategory.name,
                                    subcategoryName: station.stationType || '',
                                    name: station.stationName,
                                    image: station.images && station.images.length > 0 ? station.images[0] : null,
                                    description: station.description || '',
                                    phone: station.contactNumber || '',
                                    address: station.location || station.address || '',
                                    email: station.email || '',
                                    designation: station.officerInCharge ? `ওসি: ${station.officerInCharge}` : '',
                                    qualification: station.emergencyContact ? `জরুরী: ${station.emergencyContact}` : '',
                                    status: station.status || 'active',
                                    isPoliceStation: true,
                                    originalData: station
                                }));
                            allEntries = [
                                ...allEntries,
                                ...policeEntries
                            ];
                        }
                    }
                }
            } catch (policeError) {
                console.error('Error fetching police stations:', policeError);
            }
            // Fetch hotels data
            try {
                const hotelsData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/hotels', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (hotelsData && hotelsData.success && hotelsData.data) {
                    if (hotelsData.success && hotelsData.data) {
                        // Find "হোটেল" category
                        const hotelsCategory = categories.find((cat)=>cat.name === 'হোটেল');
                        if (hotelsCategory) {
                            // Convert hotels to entry format
                            const hotelEntries = hotelsData.data.map((hotel)=>({
                                    _id: hotel._id,
                                    categoryId: hotelsCategory._id,
                                    categoryName: 'হোটেল',
                                    subcategoryName: hotel.hotelType || '',
                                    name: hotel.hotelName,
                                    image: hotel.images && hotel.images.length > 0 ? hotel.images[0] : null,
                                    description: hotel.description || '',
                                    phone: hotel.contactNumber || '',
                                    address: hotel.location || hotel.address || '',
                                    email: hotel.email || '',
                                    designation: hotel.facilities ? `সুবিধা: ${hotel.facilities}` : '',
                                    qualification: hotel.priceRange ? `মূল্য: ${hotel.priceRange}` : '',
                                    status: hotel.status || 'active',
                                    isHotel: true,
                                    originalData: hotel
                                }));
                            allEntries = [
                                ...allEntries,
                                ...hotelEntries
                            ];
                        }
                    }
                }
            } catch (hotelsError) {
                console.error('Error fetching hotels:', hotelsError);
            }
            // Fetch restaurants data
            try {
                const restaurantsData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/restaurants', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (restaurantsData && restaurantsData.success && restaurantsData.data) {
                    if (restaurantsData.success && restaurantsData.data) {
                        // Find "রেস্টুরেন্ট" category
                        const restaurantsCategory = categories.find((cat)=>cat.name === 'রেস্টুরেন্ট');
                        if (restaurantsCategory) {
                            // Convert restaurants to entry format
                            const restaurantEntries = restaurantsData.data.map((restaurant)=>({
                                    _id: restaurant._id,
                                    categoryId: restaurantsCategory._id,
                                    categoryName: 'রেস্টুরেন্ট',
                                    subcategoryName: restaurant.cuisineType || '',
                                    name: restaurant.restaurantName,
                                    image: restaurant.images && restaurant.images.length > 0 ? restaurant.images[0] : null,
                                    description: restaurant.description || '',
                                    phone: restaurant.contactNumber || '',
                                    address: restaurant.location || restaurant.address || '',
                                    email: restaurant.email || '',
                                    designation: restaurant.specialties ? `বিশেষত্ব: ${restaurant.specialties}` : '',
                                    qualification: restaurant.priceRange ? `মূল্য: ${restaurant.priceRange}` : '',
                                    status: restaurant.status || 'active',
                                    isRestaurant: true,
                                    originalData: restaurant
                                }));
                            allEntries = [
                                ...allEntries,
                                ...restaurantEntries
                            ];
                        }
                    }
                }
            } catch (restaurantsError) {
                console.error('Error fetching restaurants:', restaurantsError);
            }
            // Fetch products data
            try {
                const productsData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["fetchWithCache"])(apiBaseUrl + '/api/products', {
                    cacheTTL: Infinity,
                    forceRefresh: false
                });
                if (productsData && productsData.success && productsData.data) {
                    if (productsData.success && productsData.data) {
                        // Find "কেনাকাটা" category
                        const productsCategory = categories.find((cat)=>cat.name === 'কেনাকাটা');
                        if (productsCategory) {
                            // Convert products to entry format
                            const productEntries = productsData.data.map((product)=>({
                                    _id: product._id,
                                    categoryId: productsCategory._id,
                                    categoryName: 'কেনাকাটা',
                                    subcategoryName: product.productType || '',
                                    name: product.productName,
                                    image: product.images && product.images.length > 0 ? product.images[0] : null,
                                    description: product.description || '',
                                    phone: product.contactNumber || '',
                                    address: product.location || '',
                                    email: product.sellerName ? `বিক্রেতা: ${product.sellerName}` : '',
                                    designation: product.category ? `ক্যাটাগরি: ${product.category}` : '',
                                    qualification: product.price ? `মূল্য: ৳ ${product.price}` : '',
                                    status: product.status || 'active',
                                    isProduct: true,
                                    originalData: product
                                }));
                            allEntries = [
                                ...allEntries,
                                ...productEntries
                            ];
                        }
                    }
                }
            } catch (productsError) {
                console.error('Error fetching products:', productsError);
            }
            console.log('✅ All entries loaded. Total:', allEntries.length, 'items');
            setEntries(allEntries);
        } catch (error) {
            console.error('❌ Error fetching entries:', error);
        }
    };
    const initializePredefinedCategories = async ()=>{
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
            title: 'নিশ্চিত করুন',
            text: 'আপনি কি সকল পূর্ব-নির্ধারিত ক্যাটাগরি যুক্ত করতে চান?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'হ্যাঁ',
            cancelButtonText: 'না'
        });
        if (result.isConfirmed) {
            try {
                for (const cat of predefinedCategories){
                    await fetch(apiBaseUrl + '/api/categories', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            name: cat.name,
                            icon: '',
                            subcategories: cat.subcategories,
                            displayIn: 'allcategory',
                            status: 'active'
                        })
                    });
                }
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('সফল!', 'সকল ক্যাটাগরি যুক্ত করা হয়েছে!', 'success');
                fetchCategories();
            } catch (error) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', 'ক্যাটাগরি যুক্ত করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };
    const handleImageChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setEntryForm({
                ...entryForm,
                image: file
            });
            const reader = new FileReader();
            reader.onloadend = ()=>{
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleCategoryIconChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setCategoryIconFile(file);
            const reader = new FileReader();
            reader.onloadend = ()=>{
                setCategoryIconPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    const handleSubcategoryIconChange = (e)=>{
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'ছবির সাইজ ৫MB এর বেশি হতে পারবে না!', 'error');
                return;
            }
            setSubcategoryIconFile(file);
            const reader = new FileReader();
            reader.onloadend = ()=>{
                setSubcategoryIconPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    const uploadImageToImageBB = async (imageFile)=>{
        const formData = new FormData();
        formData.append('image', imageFile);
        try {
            const response = await fetch('https://api.imgbb.com/1/upload?key=d62bb6fc6a1368232fc9efdb9d473807', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();
            if (data.success) {
                return data.data.url;
            } else {
                throw new Error('Image upload failed');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    };
    const handleCategorySubmit = async (e)=>{
        e.preventDefault();
        if (!categoryForm.name.trim()) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'ক্যাটাগরি নাম আবশ্যক!', 'error');
            return;
        }
        try {
            setUploading(true);
            let iconUrl = categoryForm.icon;
            // Upload icon to ImgBB if new icon selected
            if (categoryIconFile) {
                try {
                    iconUrl = await uploadImageToImageBB(categoryIconFile);
                } catch (error) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'আইকন আপলোড করতে ব্যর্থ হয়েছে!', 'error');
                    setUploading(false);
                    return;
                }
            }
            const categoryData = {
                ...categoryForm,
                icon: iconUrl
            };
            let response;
            if (editingCategory) {
                response = await fetch(apiBaseUrl + '/api/categories/' + editingCategory._id, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(categoryData)
                });
            } else {
                response = await fetch(apiBaseUrl + '/api/categories', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(categoryData)
                });
            }
            if (response.ok) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('সফল!', editingCategory ? 'ক্যাটাগরি আপডেট হয়েছে!' : 'ক্যাটাগরি যুক্ত হয়েছে!', 'success');
                setCategoryForm({
                    name: '',
                    icon: '',
                    subcategories: [],
                    status: 'active'
                });
                setCategoryIconFile(null);
                setCategoryIconPreview(null);
                setEditingCategory(null);
                fetchCategories();
            } else {
                const errorData = await response.json();
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', errorData.message || 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
            }
        } catch (error) {
            console.error('Error saving category:', error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
        } finally{
            setUploading(false);
        }
    };
    const handleEntrySubmit = async (e)=>{
        e.preventDefault();
        if (!entryForm.categoryId) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'ক্যাটাগরি নির্বাচন করুন!', 'error');
            return;
        }
        const selectedCat = categories.find((c)=>c._id === entryForm.categoryId);
        if (selectedCat?.subcategories?.length > 0 && !entryForm.subcategoryName) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'সাবক্যাটাগরি নির্বাচন করুন!', 'error');
            return;
        }
        if (!entryForm.name.trim()) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'নাম আবশ্যক!', 'error');
            return;
        }
        setUploading(true);
        try {
            let imageUrl = editingEntry?.image || '';
            if (entryForm.image) {
                imageUrl = await uploadImageToImageBB(entryForm.image);
            }
            const entryData = {
                categoryId: entryForm.categoryId,
                categoryName: entryForm.categoryName,
                subcategoryName: entryForm.subcategoryName || '',
                name: entryForm.name,
                image: imageUrl,
                designation: entryForm.designation || '',
                qualification: entryForm.qualification || '',
                address: entryForm.address || '',
                phone: entryForm.phone || '',
                email: entryForm.email || '',
                description: entryForm.description || '',
                status: entryForm.status || 'active'
            };
            let response;
            let apiEndpoint = '';
            if (editingEntry) {
                // Determine the correct API endpoint for updating based on entry type
                if (entryForm.isMarketRate) {
                    // Map to market rate API structure
                    const marketRateData = {
                        productName: entryData.name,
                        category: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        price: parseFloat(entryData.email?.replace(/[^0-9.]/g, '') || '0'),
                        unit: entryData.email?.split('/')[1] || 'কেজি',
                        previousPrice: entryData.designation ? parseFloat(entryData.designation.replace(/[^0-9.]/g, '') || '0') : undefined,
                        marketName: entryData.phone,
                        location: entryData.address,
                        description: entryData.description,
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/market-rates/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(marketRateData)
                    });
                } else if (entryForm.isTouristPlace) {
                    const touristData = {
                        name: entryData.name,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        phone: entryData.phone,
                        address: entryData.address,
                        location: entryData.address,
                        email: entryData.email,
                        entryFee: entryData.designation?.replace('প্রবেশ মূল্য: ', ''),
                        openingHours: entryData.qualification?.replace('সময়: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/tourist-places/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(touristData)
                    });
                } else if (entryForm.isHouseRental) {
                    const houseData = {
                        houseType: entryData.subcategoryName,
                        location: entryData.address,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        phone: entryData.phone,
                        address: entryData.address,
                        rentAmount: parseFloat(entryData.email?.replace(/[^0-9]/g, '') || '0'),
                        sizeArea: entryData.designation?.replace('আয়তন: ', ''),
                        bedrooms: entryData.qualification?.split(' ')[0] || '',
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/house-rentals/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(houseData)
                    });
                } else if (entryForm.isFireService) {
                    const fireData = {
                        stationName: entryData.name,
                        stationType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        emergencyNumber: entryData.phone,
                        address: entryData.address,
                        location: entryData.address,
                        email: entryData.email,
                        chiefOfficer: entryData.designation?.replace('প্রধান: ', ''),
                        operatingHours: entryData.qualification?.replace('সেবা সময়: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/fire-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(fireData)
                    });
                } else if (entryForm.isHospital) {
                    const hospitalData = {
                        hospitalName: entryData.name,
                        hospitalType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        emergencyNumber: entryData.phone,
                        address: entryData.address,
                        location: entryData.address,
                        email: entryData.email,
                        chiefDoctor: entryData.designation?.replace('প্রধান: ', ''),
                        operatingHours: entryData.qualification?.replace('সেবা সময়: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/hospitals/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(hospitalData)
                    });
                } else if (entryForm.isBusService) {
                    const busData = {
                        busServiceName: entryData.name,
                        busType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        route: entryData.address,
                        fare: entryData.email?.replace(/[^0-9]/g, ''),
                        operatorName: entryData.designation?.replace('পরিচালক: ', ''),
                        duration: entryData.qualification?.replace('সময়: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/bus-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(busData)
                    });
                } else if (entryForm.isJob) {
                    const jobData = {
                        jobTitle: entryData.name,
                        jobType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactPhone: entryData.phone,
                        location: entryData.address,
                        contactEmail: entryData.email,
                        companyName: entryData.designation?.replace('প্রতিষ্ঠান: ', ''),
                        education: entryData.qualification,
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/jobs/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(jobData)
                    });
                } else if (entryForm.isEntrepreneur) {
                    const entrepreneurData = {
                        entrepreneurName: entryData.name,
                        businessType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        email: entryData.email,
                        businessName: entryData.designation?.replace('ব্যবসা: ', ''),
                        foundedYear: entryData.qualification?.replace('প্রতিষ্ঠা: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/entrepreneurs/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(entrepreneurData)
                    });
                } else if (entryForm.isProperty) {
                    const propertyData = {
                        title: entryData.name,
                        propertyType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        price: entryData.designation?.replace(/[^0-9]/g, ''),
                        area: entryData.qualification?.split(' ')[1] || '',
                        unit: entryData.qualification?.split(' ')[2] || '',
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/properties/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(propertyData)
                    });
                } else if (entryForm.isElectricityOffice) {
                    const electricityData = {
                        officeName: entryData.name,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        emergencyContact: entryData.designation?.replace('জরুরী: ', ''),
                        workingHours: entryData.qualification,
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/electricity-offices/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(electricityData)
                    });
                } else if (entryForm.isTrainService) {
                    const trainData = {
                        trainName: entryData.name,
                        trainType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        route: entryData.address,
                        trainNumber: entryData.designation?.replace('ট্রেন নং: ', ''),
                        departureTime: entryData.qualification?.split(' - ')[0] || '',
                        arrivalTime: entryData.qualification?.split(' - ')[1] || '',
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/train-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(trainData)
                    });
                } else if (entryForm.isCourierService) {
                    const courierData = {
                        companyName: entryData.name,
                        serviceType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        deliveryAreas: entryData.address ? entryData.address.split(', ') : [],
                        deliveryTime: entryData.designation?.replace('ডেলিভারি সময়: ', ''),
                        pricing: entryData.qualification,
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/courier-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(courierData)
                    });
                } else if (entryForm.isDiagnosticCenter) {
                    const diagnosticData = {
                        centerName: entryData.name,
                        centerType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        emergencyContact: entryData.designation?.replace('জরুরী: ', ''),
                        reportDelivery: entryData.qualification?.replace('রিপোর্ট: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/diagnostic-centers/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(diagnosticData)
                    });
                } else if (entryForm.isTeacher) {
                    const teacherData = {
                        teacherName: entryData.name,
                        subject: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        specializations: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        email: entryData.email,
                        institution: entryData.designation?.replace('প্রতিষ্ঠান: ', ''),
                        qualification: entryData.qualification,
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/teachers/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(teacherData)
                    });
                } else if (entryForm.isMunicipalService) {
                    const municipalData = {
                        serviceName: entryData.name,
                        serviceType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        department: entryData.designation?.replace('বিভাগ: ', ''),
                        serviceHours: entryData.qualification?.replace('সেবার সময়: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/municipal-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(municipalData)
                    });
                } else if (entryForm.isBloodService) {
                    const bloodData = {
                        donorName: entryData.name,
                        bloodGroup: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        additionalInfo: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        availability: entryData.designation?.replace('প্রাপ্যতা: ', ''),
                        lastDonation: entryData.qualification?.replace('শেষ দান: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/blood-services/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(bloodData)
                    });
                } else if (entryForm.isPoliceStation) {
                    const policeData = {
                        stationName: entryData.name,
                        stationType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        officerInCharge: entryData.designation?.replace('ওসি: ', ''),
                        emergencyContact: entryData.qualification?.replace('জরুরী: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/police-stations/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(policeData)
                    });
                } else if (entryForm.isHotel) {
                    const hotelData = {
                        hotelName: entryData.name,
                        hotelType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        facilities: entryData.designation?.replace('সুবিধা: ', ''),
                        priceRange: entryData.qualification?.replace('মূল্য: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/hotels/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(hotelData)
                    });
                } else if (entryForm.isRestaurant) {
                    const restaurantData = {
                        restaurantName: entryData.name,
                        cuisineType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        address: entryData.address,
                        email: entryData.email,
                        specialties: entryData.designation?.replace('বিশেষত্ব: ', ''),
                        priceRange: entryData.qualification?.replace('মূল্য: ', ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/restaurants/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(restaurantData)
                    });
                } else if (entryForm.isProduct) {
                    const productData = {
                        productName: entryData.name,
                        productType: entryData.subcategoryName,
                        images: [
                            imageUrl
                        ],
                        description: entryData.description,
                        contactNumber: entryData.phone,
                        location: entryData.address,
                        sellerName: entryData.email?.replace('বিক্রেতা: ', ''),
                        category: entryData.designation?.replace('ক্যাটাগরি: ', ''),
                        price: entryData.qualification?.replace(/[^0-9.]/g, ''),
                        status: entryData.status
                    };
                    apiEndpoint = apiBaseUrl + '/api/products/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(productData)
                    });
                } else {
                    // Regular category entry
                    apiEndpoint = apiBaseUrl + '/api/categories/entries/' + editingEntry._id;
                    response = await fetch(apiEndpoint, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(entryData)
                    });
                }
            } else {
                // Creating new entry - use regular category entry endpoint
                response = await fetch(apiBaseUrl + '/api/categories/entries', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(entryData)
                });
            }
            if (response.ok) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('সফল!', editingEntry ? 'এন্ট্রি আপডেট হয়েছে!' : 'এন্ট্রি যুক্ত হয়েছে!', 'success');
                setEntryForm({
                    categoryId: '',
                    categoryName: '',
                    subcategoryName: '',
                    name: '',
                    image: null,
                    designation: '',
                    qualification: '',
                    address: '',
                    phone: '',
                    email: '',
                    description: '',
                    status: 'active',
                    // Reset all entry type flags
                    isMarketRate: false,
                    isTouristPlace: false,
                    isHouseRental: false,
                    isFireService: false,
                    isHospital: false,
                    isBusService: false,
                    isJob: false,
                    isEntrepreneur: false,
                    isProperty: false,
                    isElectricityOffice: false,
                    isTrainService: false,
                    isCourierService: false,
                    isDiagnosticCenter: false,
                    isTeacher: false,
                    isMunicipalService: false,
                    isBloodService: false,
                    isPoliceStation: false,
                    isHotel: false,
                    isRestaurant: false,
                    isProduct: false
                });
                setImagePreview(null);
                setEditingEntry(null);
                fetchEntries();
            } else {
                const errorData = await response.json();
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', errorData.message || 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
            }
        } catch (error) {
            console.error('Error saving entry:', error);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', 'সেভ করতে ব্যর্থ হয়েছে!', 'error');
        } finally{
            setUploading(false);
        }
    };
    const handleDeleteCategory = async (id)=>{
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
            title: 'ডিলিট করবেন?',
            text: 'এই ক্যাটাগরিটি ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });
        if (result.isConfirmed) {
            try {
                const response = await fetch(apiBaseUrl + '/api/categories/' + id + '?' + new Date().getTime(), {
                    method: 'DELETE',
                    headers: {
                        'Cache-Control': 'no-cache',
                        'Pragma': 'no-cache'
                    }
                });
                if (response.ok) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ডিলিট!', 'ক্যাটাগরি ডিলিট হয়েছে!', 'success');
                    fetchCategories();
                }
            } catch (error) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ব্যর্থ!', 'ডিলিট করতে ব্যর্থ হয়েছে!', 'error');
            }
        }
    };
    const handleDeleteEntry = async (id)=>{
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
            title: 'ডিলিট করবেন?',
            text: 'এই এন্ট্রিটি ডিলিট করতে চান?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'হ্যাঁ, ডিলিট করুন',
            cancelButtonText: 'বাতিল'
        });
        if (result.isConfirmed) {
            try {
                // Find the entry to determine its type
                const entry = entries.find((e)=>e._id === id);
                if (!entry) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'এন্ট্রি খুঁজে পাওয়া যায়নি!', 'error');
                    return;
                }
                let apiEndpoint = '';
                let entryType = 'সাধারণ এন্ট্রি';
                // Determine the correct API endpoint based on entry type
                if (entry.isMarketRate) {
                    apiEndpoint = apiBaseUrl + '/api/market-rates/' + id;
                    entryType = 'বাজার দর';
                } else if (entry.isTouristPlace) {
                    apiEndpoint = apiBaseUrl + '/api/tourist-places/' + id;
                    entryType = 'দর্শনীয় স্থান';
                } else if (entry.isHouseRental) {
                    apiEndpoint = apiBaseUrl + '/api/house-rentals/' + id;
                    entryType = 'বাসা ভাড়া';
                } else if (entry.isFireService) {
                    apiEndpoint = apiBaseUrl + '/api/fire-services/' + id;
                    entryType = 'ফায়ার সার্ভিস';
                } else if (entry.isHospital) {
                    apiEndpoint = apiBaseUrl + '/api/hospitals/' + id;
                    entryType = 'হাসপাতাল';
                } else if (entry.isBusService) {
                    apiEndpoint = apiBaseUrl + '/api/bus-services/' + id;
                    entryType = 'বাস সেবা';
                } else if (entry.isJob) {
                    apiEndpoint = apiBaseUrl + '/api/jobs/' + id;
                    entryType = 'চাকরি';
                } else if (entry.isEntrepreneur) {
                    apiEndpoint = apiBaseUrl + '/api/entrepreneurs/' + id;
                    entryType = 'উদ্যোক্তা';
                } else if (entry.isProperty) {
                    apiEndpoint = apiBaseUrl + '/api/properties/' + id;
                    entryType = 'সম্পত্তি';
                } else if (entry.isElectricityOffice) {
                    apiEndpoint = apiBaseUrl + '/api/electricity-offices/' + id;
                    entryType = 'বিদ্যুৎ অফিস';
                } else if (entry.isTrainService) {
                    apiEndpoint = apiBaseUrl + '/api/train-services/' + id;
                    entryType = 'ট্রেন সেবা';
                } else if (entry.isCourierService) {
                    apiEndpoint = apiBaseUrl + '/api/courier-services/' + id;
                    entryType = 'কুরিয়ার সেবা';
                } else if (entry.isDiagnosticCenter) {
                    apiEndpoint = apiBaseUrl + '/api/diagnostic-centers/' + id;
                    entryType = 'ডায়াগনস্টিক সেন্টার';
                } else if (entry.isTeacher) {
                    apiEndpoint = apiBaseUrl + '/api/teachers/' + id;
                    entryType = 'শিক্ষক';
                } else if (entry.isMunicipalService) {
                    apiEndpoint = apiBaseUrl + '/api/municipal-services/' + id;
                    entryType = 'পৌরসেবা';
                } else if (entry.isBloodService) {
                    apiEndpoint = apiBaseUrl + '/api/blood-services/' + id;
                    entryType = 'রক্ত সেবা';
                } else if (entry.isPoliceStation) {
                    apiEndpoint = apiBaseUrl + '/api/police-stations/' + id;
                    entryType = 'থানা';
                } else if (entry.isHotel) {
                    apiEndpoint = apiBaseUrl + '/api/hotels/' + id;
                    entryType = 'হোটেল';
                } else if (entry.isRestaurant) {
                    apiEndpoint = apiBaseUrl + '/api/restaurants/' + id;
                    entryType = 'রেস্টুরেন্ট';
                } else if (entry.isProduct) {
                    apiEndpoint = apiBaseUrl + '/api/products/' + id;
                    entryType = 'পণ্য';
                } else {
                    // Default to regular category entry
                    apiEndpoint = apiBaseUrl + '/api/categories/entries/' + id;
                }
                // Validate endpoint before making request
                if (!apiEndpoint || apiEndpoint === apiBaseUrl) {
                    throw new Error('Invalid API endpoint constructed');
                }
                console.log('🗑️ Deleting entry:', {
                    id,
                    name: entry.name,
                    type: entryType,
                    category: entry.categoryName,
                    endpoint: apiEndpoint,
                    baseUrl: apiBaseUrl
                });
                // Log the exact URL being called
                console.log('🌐 Making DELETE request to:', apiEndpoint);
                console.log('📋 Request details:', {
                    method: 'DELETE',
                    url: apiEndpoint,
                    headers: {
                        'Content-Type': 'application/json',
                        'Cache-Control': 'no-cache',
                        'Pragma': 'no-cache'
                    }
                });
                let response;
                console.log('🔄 Starting DELETE request to:', apiEndpoint);
                console.log('📦 Using API Base URL:', apiBaseUrl);
                console.log('🎯 Entry Type:', entryType);
                console.log('🆔 Entry ID:', id);
                // Use original fetch to bypass FetchPatcher
                try {
                    const fetchFn = window.originalFetch || fetch;
                    console.log('📤 Making DELETE request with', window.originalFetch ? 'originalFetch' : 'fetch');
                    response = await fetchFn(apiEndpoint, {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                            'Cache-Control': 'no-cache',
                            'Pragma': 'no-cache'
                        }
                    });
                    console.log('✅ Fetch completed, response:', response);
                    console.log('✅ Response ok:', response.ok, 'Status:', response.status);
                } catch (fetchError) {
                    console.error('❌ XHR request failed:', fetchError);
                    console.error('❌ Error message:', fetchError?.message);
                    console.error('⚠️ This catch block will now show error and RETURN');
                    const errorMsg = fetchError?.message || 'Network connection failed';
                    await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                        icon: 'error',
                        title: 'সার্ভার সংযোগ ব্যর্থ',
                        html: `
                            <p>${errorMsg}</p>
                            <div class="text-xs text-left mt-3 p-2 bg-gray-100 rounded">
                                <p><strong>Endpoint:</strong> ${apiEndpoint}</p>
                                <p><strong>পরামর্শ:</strong> ইন্টারনেট সংযোগ চেক করুন</p>
                            </div>
                        `,
                        confirmButtonText: 'ঠিক আছে'
                    });
                    console.error('⚠️ About to RETURN from catch block');
                    return;
                }
                console.log('✅ Past the try-catch block');
                console.log('✅ Request completed, checking response...');
                console.log('📡 Response type:', typeof response);
                console.log('📡 Response object:', response);
                console.log('📡 Response.ok:', response?.ok);
                console.log('📡 Response.status:', response?.status);
                if (!response) {
                    console.error('❌ No response received! Response is:', response);
                    await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                        icon: 'error',
                        title: 'ত্রুটি',
                        text: 'সার্ভার থেকে কোনো সাড়া পাওয়া যায়নি',
                        confirmButtonText: 'ঠিক আছে'
                    });
                    return;
                }
                // Check success using multiple methods
                const isSuccess = response.ok === true || response.status === 200 || response.status === 204;
                console.log('🔍 Is Success:', isSuccess);
                if (isSuccess) {
                    console.log('✅ Delete successful! Status:', response.status);
                    await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                        icon: 'success',
                        title: 'ডিলিট!',
                        text: `${entryType} সফলভাবে ডিলিট হয়েছে!`,
                        timer: 2000,
                        showConfirmButton: false
                    });
                    // Clear cache and refresh
                    try {
                        clearBrowserCache();
                        await fetchEntries();
                        console.log('✅ Successfully refreshed entries');
                    } catch (refreshError) {
                        console.error('⚠️ Error refreshing entries:', refreshError);
                    // Don't fail the delete operation if refresh fails
                    }
                } else {
                    console.log('⚠️ Delete failed - Status:', response.status);
                    let errorMessage = 'ডিলিট করতে ব্যর্থ হয়েছে!';
                    let errorDetails = '';
                    try {
                        const errorData = await response.json();
                        console.log('📄 Error data:', errorData);
                        errorMessage = errorData?.message || errorMessage;
                        errorDetails = JSON.stringify(errorData);
                    } catch (jsonError) {
                        console.log('⚠️ Could not parse error response:', jsonError);
                        try {
                            errorMessage = `Server Error: ${response.status || 'Unknown'} ${response.statusText || ''}`;
                        } catch (e) {
                            errorMessage = 'সার্ভার ত্রুটি';
                        }
                    }
                    try {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                            icon: 'error',
                            title: 'ডিলিট ব্যর্থ',
                            html: `
                                <p>${errorMessage}</p>
                                <div class="text-xs text-left mt-3 p-2 bg-gray-100 rounded">
                                    <p><strong>Status:</strong> ${response?.status || 'N/A'} ${response?.statusText || ''}</p>
                                    <p><strong>Endpoint:</strong> ${apiEndpoint || 'N/A'}</p>
                                    ${errorDetails ? `<p><strong>Details:</strong> ${errorDetails}</p>` : ''}
                                </div>
                            `,
                            confirmButtonText: 'ঠিক আছে'
                        });
                    } catch (swalError) {
                        console.error('⚠️ Error showing Swal:', swalError);
                        alert('ডিলিট ব্যর্থ: ' + errorMessage);
                    }
                }
            } catch (error) {
                // Safe error logging with console.log instead of console.error
                try {
                    console.log('⚠️ Outer catch - Delete error:', error);
                    console.log('⚠️ Error type:', typeof error);
                    console.log('⚠️ Error constructor:', error?.constructor?.name);
                    console.log('⚠️ Error name:', error?.name);
                    console.log('⚠️ Error message:', error?.message);
                    console.log('⚠️ Error toString:', String(error));
                } catch (logError) {
                    console.log('⚠️ Could not log error:', logError);
                }
                // Extract error message safely
                let errorMsg = 'ডিলিট করতে ব্যর্থ হয়েছে!';
                try {
                    if (error) {
                        errorMsg = error?.message || error?.toString?.() || String(error) || errorMsg;
                    }
                } catch (e) {
                    console.log('⚠️ Could not extract error message');
                }
                const detailedMsg = errorMsg.includes?.('fetch') ? 'নেটওয়ার্ক সংযোগ চেক করুন অথবা সার্ভার চালু আছে কিনা দেখুন।' : errorMsg;
                await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: 'error',
                    title: 'ডিলিট ব্যর্থ!',
                    html: `<p>${detailedMsg}</p><p class="text-xs text-gray-500 mt-2">Error: ${errorMsg}</p>`,
                    confirmButtonText: 'ঠিক আছে'
                });
            }
        }
    };
    const addSubcategory = async ()=>{
        if (!newSubcategory.trim()) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'সাবক্যাটাগরি নাম আবশ্যক!', 'error');
            return;
        }
        // Check for duplicate only when adding new (not editing)
        if (editingSubcategoryIndex === null) {
            const existingSubcat = categoryForm.subcategories.find((sub)=>(typeof sub === 'string' ? sub : sub.name) === newSubcategory.trim());
            if (existingSubcat) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'এই সাবক্যাটাগরি ইতিমধ্যে যুক্ত আছে!', 'error');
                return;
            }
        }
        try {
            let iconUrl = '';
            // If editing, keep existing icon if no new file selected
            if (editingSubcategoryIndex !== null) {
                const existingSub = categoryForm.subcategories[editingSubcategoryIndex];
                iconUrl = typeof existingSub === 'string' ? '' : existingSub.icon || '';
            }
            if (subcategoryIconFile) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                    title: 'আপলোড হচ্ছে...',
                    text: 'সাবক্যাটাগরি আইকন আপলোড হচ্ছে',
                    allowOutsideClick: false,
                    didOpen: ()=>{
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].showLoading();
                    }
                });
                iconUrl = await uploadImageToImageBB(subcategoryIconFile);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].close();
            }
            const subcategoryObj = {
                name: newSubcategory.trim(),
                icon: iconUrl
            };
            if (editingSubcategoryIndex !== null) {
                // Update existing subcategory
                const updatedSubcategories = [
                    ...categoryForm.subcategories
                ];
                updatedSubcategories[editingSubcategoryIndex] = subcategoryObj;
                setCategoryForm({
                    ...categoryForm,
                    subcategories: updatedSubcategories
                });
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('সফল!', 'সাবক্যাটাগরি আপডেট হয়েছে!', 'success');
                setEditingSubcategoryIndex(null);
            } else {
                // Add new subcategory
                setCategoryForm({
                    ...categoryForm,
                    subcategories: [
                        ...categoryForm.subcategories,
                        subcategoryObj
                    ]
                });
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('সফল!', 'সাবক্যাটাগরি যুক্ত হয়েছে!', 'success');
            }
            setNewSubcategory('');
            setSubcategoryIconFile(null);
            setSubcategoryIconPreview(null);
        } catch (error) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire('ত্রুটি!', 'আইকন আপলোড করতে ব্যর্থ হয়েছে!', 'error');
        }
    };
    const editSubcategory = (index)=>{
        const sub = categoryForm.subcategories[index];
        const subName = typeof sub === 'string' ? sub : sub.name;
        const subIcon = typeof sub === 'string' ? '' : sub.icon;
        setNewSubcategory(subName);
        setEditingSubcategoryIndex(index);
        if (subIcon) {
            setSubcategoryIconPreview(subIcon);
        }
    };
    const cancelSubcategoryEdit = ()=>{
        setNewSubcategory('');
        setEditingSubcategoryIndex(null);
        setSubcategoryIconFile(null);
        setSubcategoryIconPreview(null);
    };
    const removeSubcategory = (index)=>{
        setCategoryForm({
            ...categoryForm,
            subcategories: categoryForm.subcategories.filter((_, i)=>i !== index)
        });
    };
    const filteredEntries = entries.filter((entry)=>{
        if (!selectedCategory && !selectedSubcategory) return true;
        if (selectedCategory && entry.categoryId !== selectedCategory) return false;
        if (selectedSubcategory && entry.subcategoryName !== selectedSubcategory) return false;
        return true;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-start mb-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-3xl sm:text-4xl font-bold text-gray-900",
                                    children: "ক্যাটাগরি ম্যানেজমেন্ট"
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2248,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600 mt-1",
                                    children: "ক্যাটাগরি এবং সাবক্যাটাগরি ম্যানেজ করুন"
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2249,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                cacheStats && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xs text-gray-500 mt-1",
                                    children: [
                                        "💾 ক্যাশ: ",
                                        cacheStats.totalItems,
                                        " আইটেম (",
                                        Math.round(cacheStats.totalSize / 1024),
                                        "KB)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2251,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2247,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: forceRefreshData,
                            className: "bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold shadow-md",
                            title: "ক্যাশ ক্লিয়ার করে ডেটা রিফ্রেশ করুন",
                            children: "🔄 রিফ্রেশ"
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2256,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                const stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cache$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getCacheStats"])();
                                console.log('Cache Stats:', stats);
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fire({
                                    title: 'ক্যাশ স্ট্যাটাস',
                                    html: `
                                    <div class="text-left">
                                        <p><strong>মোট আইটেম:</strong> ${stats?.totalItems || 0}</p>
                                        <p><strong>মোট সাইজ:</strong> ${Math.round((stats?.totalSize || 0) / 1024)}KB</p>
                                        <p><strong>এক্সপায়ার্ড আইটেম:</strong> ${stats?.items?.filter((i)=>i.expired).length || 0}</p>
                                    </div>
                                `,
                                    confirmButtonText: 'ঠিক আছে'
                                });
                            },
                            className: "bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-all text-sm font-semibold shadow-md ml-2",
                            title: "ক্যাশের বিস্তারিত তথ্য দেখুন",
                            children: "📊 ক্যাশ"
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2263,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/dashboard/categories/page.jsx",
                    lineNumber: 2246,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/dashboard/categories/page.jsx",
                lineNumber: 2245,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setActiveTab('categories'),
                            className: 'flex-1 px-6 py-3 rounded-xl font-semibold transition-all ' + (activeTab === 'categories' ? 'bg-[#0F3A47] text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                            children: "📂 ক্যাটাগরি"
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2290,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setActiveTab('entries'),
                            className: 'flex-1 px-6 py-3 rounded-xl font-semibold transition-all ' + (activeTab === 'entries' ? 'bg-[#0F3A47] text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                            children: "📝 এন্ট্রি"
                        }, void 0, false, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2300,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/dashboard/categories/page.jsx",
                    lineNumber: 2289,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/app/dashboard/categories/page.jsx",
                lineNumber: 2288,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            activeTab === 'categories' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    categories.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-bold text-blue-900 mb-2",
                                            children: "দ্রুত শুরু করুন"
                                        }, void 0, false, {
                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                            lineNumber: 2321,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-blue-700",
                                            children: "পূর্ব-নির্ধারিত সকল ক্যাটাগরি এক ক্লিকে যুক্ত করুন"
                                        }, void 0, false, {
                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                            lineNumber: 2322,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2320,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: initializePredefinedCategories,
                                    className: "bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-all font-semibold shadow-lg",
                                    children: "⚡ ক্যাটাগরি ইনিশিয়ালাইজ করুন"
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2324,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/dashboard/categories/page.jsx",
                            lineNumber: 2319,
                            columnNumber: 29
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2318,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold text-gray-900 mb-6",
                                children: editingCategory ? '✏️ ক্যাটাগরি আপডেট করুন' : '➕ নতুন ক্যাটাগরি যুক্ত করুন'
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2336,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleCategorySubmit,
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: [
                                                            "ক্যাটাগরি নাম ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-red-500",
                                                                children: "*"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2343,
                                                                columnNumber: 55
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2342,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: categoryForm.name,
                                                        onChange: (e)=>setCategoryForm({
                                                                ...categoryForm,
                                                                name: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "ক্যাটাগরির নাম লিখুন",
                                                        required: true
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2345,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2341,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "আইকন/ছবি আপলোড করুন"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2355,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    !(categoryIconPreview || categoryForm.icon) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                id: "categoryIconUpload",
                                                                type: "file",
                                                                accept: "image/*",
                                                                onChange: handleCategoryIconChange,
                                                                className: "hidden"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2362,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                htmlFor: "categoryIconUpload",
                                                                className: "flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#0F3A47] hover:bg-gray-50 transition-all group",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-col items-center justify-center",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-12 h-12 mb-2 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                className: "w-6 h-6 text-white",
                                                                                fill: "none",
                                                                                stroke: "currentColor",
                                                                                viewBox: "0 0 24 24",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                    strokeLinecap: "round",
                                                                                    strokeLinejoin: "round",
                                                                                    strokeWidth: "2",
                                                                                    d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                    lineNumber: 2376,
                                                                                    columnNumber: 61
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2375,
                                                                                columnNumber: 57
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2374,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-semibold text-gray-700 mb-1",
                                                                            children: "ক্লিক করে ছবি আপলোড করুন"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2379,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs text-gray-500",
                                                                            children: "PNG, JPG, WebP (সর্বোচ্চ 5MB)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2380,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2373,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2369,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2361,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative group",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-4 p-4 bg-gray-50 border-2 border-gray-200 rounded-xl",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "relative flex-shrink-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                            src: categoryIconPreview || categoryForm.icon,
                                                                            alt: "Icon Preview",
                                                                            className: "w-20 h-20 object-contain rounded-lg border-2 border-white shadow-sm"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2388,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 rounded-lg transition-all"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2393,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2387,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-1 min-w-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm font-semibold text-gray-700 truncate",
                                                                            children: "ক্যাটাগরি আইকন"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2396,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-xs text-gray-500 mt-1",
                                                                            children: "আপলোড সম্পন্ন হয়েছে ✓"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2397,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2395,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            htmlFor: "categoryIconUpload",
                                                                            className: "px-3 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-all cursor-pointer",
                                                                            children: "পরিবর্তন"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2400,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                            id: "categoryIconUpload",
                                                                            type: "file",
                                                                            accept: "image/*",
                                                                            onChange: handleCategoryIconChange,
                                                                            className: "hidden"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2406,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>{
                                                                                setCategoryIconPreview(null);
                                                                                setCategoryIconFile(null);
                                                                                setCategoryForm({
                                                                                    ...categoryForm,
                                                                                    icon: ''
                                                                                });
                                                                            },
                                                                            className: "px-3 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-all",
                                                                            children: "মুছুন"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2413,
                                                                            columnNumber: 53
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2399,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                            lineNumber: 2386,
                                                            columnNumber: 45
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2385,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2354,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2340,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                                children: [
                                                    "প্রদর্শন স্থান ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-red-500",
                                                        children: "*"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2434,
                                                        columnNumber: 52
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2433,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: categoryForm.displayIn,
                                                onChange: (e)=>setCategoryForm({
                                                        ...categoryForm,
                                                        displayIn: e.target.value
                                                    }),
                                                className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                required: true,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "topcategory",
                                                        children: "📌 টপ ক্যাটাগরি (প্রথম ৮টি)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2442,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "allcategory",
                                                        children: "📂 সকল ক্যাটাগরি"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2443,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "both",
                                                        children: "🔄 উভয় স্থানে"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2444,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2436,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gray-500 mt-2",
                                                children: "💡 টপ ক্যাটাগরি: হোম পেজের উপরে ২ সারিতে দেখাবে | সকল ক্যাটাগরি: নিচের গ্রিডে দেখাবে"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2446,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2432,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                                children: [
                                                    "সাবক্যাটাগরি",
                                                    editingSubcategoryIndex !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full",
                                                        children: "✏️ আপডেট মোডে"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2456,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2453,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: newSubcategory,
                                                                onChange: (e)=>setNewSubcategory(e.target.value),
                                                                onKeyPress: (e)=>e.key === 'Enter' && (e.preventDefault(), addSubcategory()),
                                                                className: "flex-1 text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                                placeholder: "সাবক্যাটাগরি নাম লিখুন"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2461,
                                                                columnNumber: 41
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: addSubcategory,
                                                                className: "text-white px-6 py-3 rounded-xl transition-all font-semibold whitespace-nowrap " + (editingSubcategoryIndex !== null ? "bg-blue-500 hover:bg-blue-600" : "bg-green-500 hover:bg-green-600"),
                                                                children: editingSubcategoryIndex !== null ? '✓ আপডেট করুন' : '➕ যুক্ত করুন'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2469,
                                                                columnNumber: 41
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            editingSubcategoryIndex !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: cancelSubcategoryEdit,
                                                                className: "bg-gray-500 text-white px-6 py-3 rounded-xl hover:bg-gray-600 transition-all font-semibold whitespace-nowrap",
                                                                children: "✕ বাতিল"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2477,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2460,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                className: "block text-xs text-gray-600 mb-2",
                                                                children: "সাবক্যাটাগরি আইকন (ঐচ্ছিক)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2487,
                                                                columnNumber: 41
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            !subcategoryIconPreview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        id: "subcategoryIconUpload",
                                                                        type: "file",
                                                                        accept: "image/*",
                                                                        onChange: handleSubcategoryIconChange,
                                                                        className: "hidden"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2492,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        htmlFor: "subcategoryIconUpload",
                                                                        className: "flex items-center justify-center gap-3 w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#0F3A47] hover:bg-gray-50 transition-all group",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                    className: "w-5 h-5 text-white",
                                                                                    fill: "none",
                                                                                    stroke: "currentColor",
                                                                                    viewBox: "0 0 24 24",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                        strokeLinecap: "round",
                                                                                        strokeLinejoin: "round",
                                                                                        strokeWidth: "2",
                                                                                        d: "M12 4v16m8-8H4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                        lineNumber: 2505,
                                                                                        columnNumber: 61
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                    lineNumber: 2504,
                                                                                    columnNumber: 57
                                                                                }, ("TURBOPACK compile-time value", void 0))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2503,
                                                                                columnNumber: 53
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "text-left",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "text-sm font-medium text-gray-700",
                                                                                        children: "আইকন যুক্ত করুন"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                        lineNumber: 2509,
                                                                                        columnNumber: 57
                                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "text-xs text-gray-500",
                                                                                        children: "PNG, JPG (5MB পর্যন্ত)"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                        lineNumber: 2510,
                                                                                        columnNumber: 57
                                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2508,
                                                                                columnNumber: 53
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2499,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2491,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-3 p-3 bg-green-50 border-2 border-green-200 rounded-xl",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                        src: subcategoryIconPreview,
                                                                        alt: "Subcategory Icon Preview",
                                                                        className: "w-12 h-12 object-contain rounded-lg border-2 border-white shadow-sm flex-shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2516,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex-1 min-w-0",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs font-semibold text-gray-700",
                                                                                children: "আইকন প্রস্তুত"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2522,
                                                                                columnNumber: 53
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-xs text-gray-500",
                                                                                children: "আপলোড হবে সেভ করার পর"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2523,
                                                                                columnNumber: 53
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2521,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: ()=>{
                                                                            setSubcategoryIconPreview(null);
                                                                            setSubcategoryIconFile(null);
                                                                        },
                                                                        className: "px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-lg hover:bg-red-600 transition-all flex-shrink-0",
                                                                        children: "✕ মুছুন"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2525,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2515,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2486,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2459,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-2 mt-4",
                                                children: categoryForm.subcategories.map((sub, index)=>{
                                                    const subName = typeof sub === 'string' ? sub : sub.name;
                                                    const subIcon = typeof sub === 'string' ? null : sub.icon;
                                                    const isEditing = editingSubcategoryIndex === index;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "border-2 text-blue-800 px-3 py-2 rounded-lg flex items-center gap-2 " + (isEditing ? "bg-yellow-50 border-yellow-400" : "bg-blue-50 border-blue-200"),
                                                        children: [
                                                            subIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: subIcon,
                                                                alt: subName,
                                                                className: "w-6 h-6 object-contain"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2547,
                                                                columnNumber: 53
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium",
                                                                children: subName
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2549,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>editSubcategory(index),
                                                                className: "text-blue-600 hover:text-blue-800 font-bold ml-1",
                                                                title: "এডিট করুন",
                                                                children: "✏️"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2550,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>removeSubcategory(index),
                                                                className: "text-red-600 hover:text-red-800 font-bold",
                                                                title: "ডিলিট করুন",
                                                                children: "✕"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2558,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2545,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0));
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2539,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2452,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-3 pt-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: uploading,
                                                className: "flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed",
                                                children: uploading ? '⏳ আপলোড হচ্ছে...' : editingCategory ? '✓ আপডেট করুন' : '+ ক্যাটাগরি যুক্ত করুন'
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2573,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            editingCategory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setEditingCategory(null);
                                                    setCategoryForm({
                                                        name: '',
                                                        icon: '',
                                                        subcategories: [],
                                                        displayIn: 'allcategory',
                                                        status: 'active'
                                                    });
                                                    setCategoryIconFile(null);
                                                    setCategoryIconPreview(null);
                                                },
                                                className: "flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold",
                                                children: "✕ বাতিল করুন"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2581,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2572,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2339,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2335,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold text-gray-900 mb-6",
                                children: "📋 সকল ক্যাটাগরি"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2600,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center py-20",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto"
                                }, void 0, false, {
                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                    lineNumber: 2603,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2602,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0)) : categories.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center py-20 text-gray-500",
                                children: "কোন ক্যাটাগরি পাওয়া যায়নি"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2606,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                                children: categories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-2 border-gray-100 rounded-xl p-5 hover:shadow-lg transition-all",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between mb-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-3",
                                                        children: [
                                                            category.icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: category.icon,
                                                                alt: category.name,
                                                                className: "w-10 h-10 object-contain"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2614,
                                                                columnNumber: 53
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-lg font-bold text-gray-900",
                                                                        children: category.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2621,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex gap-2 mt-1",
                                                                        children: [
                                                                            category.displayIn === 'topcategory' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium",
                                                                                children: "📌 টপ"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2624,
                                                                                columnNumber: 61
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            category.displayIn === 'allcategory' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium",
                                                                                children: "📂 সকল"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2627,
                                                                                columnNumber: 61
                                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                                            category.displayIn === 'both' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-medium",
                                                                                children: "🔄 উভয়"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                                lineNumber: 2630,
                                                                                columnNumber: 61
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 2622,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2620,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2612,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: 'px-3 py-1 rounded-full text-xs font-bold ' + (category.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'),
                                                        children: category.status === 'active' ? '✓ একটিভ' : '✕ সাসপেন্ড'
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2635,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2611,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            category.subcategories && category.subcategories.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-gray-500 mb-2",
                                                        children: [
                                                            "সাবক্যাটাগরি: ",
                                                            category.subcategories.length,
                                                            "টি"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2643,
                                                        columnNumber: 49
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-wrap gap-1",
                                                        children: [
                                                            category.subcategories.slice(0, 3).map((sub, idx)=>{
                                                                const subName = typeof sub === 'string' ? sub : sub.name;
                                                                const subIcon = typeof sub === 'string' ? null : sub.icon;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded flex items-center gap-1",
                                                                    children: [
                                                                        subIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                            src: subIcon,
                                                                            alt: subName,
                                                                            className: "w-4 h-4 object-contain"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                            lineNumber: 2650,
                                                                            columnNumber: 77
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        subName
                                                                    ]
                                                                }, idx, true, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2649,
                                                                    columnNumber: 61
                                                                }, ("TURBOPACK compile-time value", void 0));
                                                            }),
                                                            category.subcategories.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs text-gray-500",
                                                                children: [
                                                                    "+",
                                                                    category.subcategories.length - 3,
                                                                    " আরও"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2656,
                                                                columnNumber: 57
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2644,
                                                        columnNumber: 49
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2642,
                                                columnNumber: 45
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>{
                                                            setEditingCategory(category);
                                                            setCategoryForm({
                                                                name: category.name,
                                                                icon: category.icon || '',
                                                                subcategories: category.subcategories || [],
                                                                displayIn: category.displayIn || 'allcategory',
                                                                status: category.status
                                                            });
                                                            window.scrollTo({
                                                                top: 0,
                                                                behavior: 'smooth'
                                                            });
                                                        },
                                                        className: "flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold",
                                                        children: "✏️ এডিট"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2662,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>handleDeleteCategory(category._id),
                                                        className: "flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all text-sm font-semibold",
                                                        children: "🗑️ ডিলিট"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2678,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2661,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, category._id, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2610,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2608,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2599,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true),
            activeTab === 'entries' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold text-gray-900",
                                        children: editingEntry ? '✏️ এন্ট্রি আপডেট করুন' : '➕ নতুন এন্ট্রি যুক্ত করুন'
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2699,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    editingEntry && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3 p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-blue-800",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "📝 আপডেট মোড:"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2705,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                " ",
                                                entryForm.categoryName,
                                                entryForm.subcategoryName && ` → ${entryForm.subcategoryName}`,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-2 text-xs bg-blue-200 px-2 py-1 rounded-full",
                                                    children: entryForm.isMarketRate || entryForm.isTouristPlace || entryForm.isHouseRental || entryForm.isFireService || entryForm.isHospital || entryForm.isBusService || entryForm.isJob || entryForm.isEntrepreneur || entryForm.isProperty || entryForm.isElectricityOffice || entryForm.isTrainService || entryForm.isCourierService || entryForm.isDiagnosticCenter || entryForm.isTeacher || entryForm.isMunicipalService || entryForm.isBloodService || entryForm.isPoliceStation || entryForm.isHotel || entryForm.isRestaurant || entryForm.isProduct ? 'বিশেষ এন্ট্রি' : 'সাধারণ এন্ট্রি'
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2707,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                            lineNumber: 2704,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2703,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2698,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleEntrySubmit,
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: [
                                                            "ক্যাটাগরি ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-red-500",
                                                                children: "*"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2724,
                                                                columnNumber: 51
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2723,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: entryForm.categoryId,
                                                        onChange: (e)=>{
                                                            const selectedCat = categories.find((c)=>c._id === e.target.value);
                                                            setEntryForm({
                                                                ...entryForm,
                                                                categoryId: e.target.value,
                                                                categoryName: selectedCat?.name || '',
                                                                subcategoryName: ''
                                                            });
                                                        },
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                children: "ক্যাটাগরি নির্বাচন করুন"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2739,
                                                                columnNumber: 41
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            categories.filter((c)=>c.status === 'active').map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: cat._id,
                                                                    children: cat.name
                                                                }, cat._id, false, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2741,
                                                                    columnNumber: 45
                                                                }, ("TURBOPACK compile-time value", void 0)))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2726,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2722,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: [
                                                            "সাবক্যাটাগরি ",
                                                            entryForm.categoryId && categories.find((c)=>c._id === entryForm.categoryId)?.subcategories?.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-red-500",
                                                                children: "*"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2747,
                                                                columnNumber: 162
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2746,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    !entryForm.categoryId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 flex items-center",
                                                        children: "প্রথমে ক্যাটাগরি নির্বাচন করুন"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2750,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)) : categories.find((c)=>c._id === entryForm.categoryId)?.subcategories?.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 flex items-center",
                                                        children: "এই ক্যাটাগরিতে কোন সাবক্যাটাগরি নেই"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2754,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        value: entryForm.subcategoryName,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                subcategoryName: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "",
                                                                children: "সাবক্যাটাগরি নির্বাচন করুন"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2763,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            categories.find((c)=>c._id === entryForm.categoryId)?.subcategories?.map((sub, idx)=>{
                                                                const subName = typeof sub === 'string' ? sub : sub.name;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: subName,
                                                                    children: subName
                                                                }, idx, false, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2767,
                                                                    columnNumber: 53
                                                                }, ("TURBOPACK compile-time value", void 0));
                                                            })
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2758,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2745,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2721,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: [
                                                            "নাম ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-red-500",
                                                                children: "*"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2778,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2777,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: entryForm.name,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                name: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "নাম লিখুন"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2780,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2776,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "পেশা/উপাধি"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2789,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: entryForm.designation,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                designation: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "পেশা লিখুন"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2790,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2788,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2775,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "যোগ্যতা"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2802,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: entryForm.qualification,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                qualification: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "যোগ্যতা লিখুন"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2803,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2801,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "ফোন নম্বর"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2812,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "tel",
                                                        value: entryForm.phone,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                phone: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "ফোন নম্বর"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2813,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2811,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2800,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "ইমেইল"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2825,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "email",
                                                        value: entryForm.email,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                email: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "ইমেইল"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2826,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2824,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "block text-sm font-semibold text-gray-700 mb-2",
                                                        children: "ঠিকানা"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2835,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "text",
                                                        value: entryForm.address,
                                                        onChange: (e)=>setEntryForm({
                                                                ...entryForm,
                                                                address: e.target.value
                                                            }),
                                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                                        placeholder: "ঠিকানা"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2836,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2834,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2823,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                                children: "বিবরণ"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2847,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                value: entryForm.description,
                                                onChange: (e)=>setEntryForm({
                                                        ...entryForm,
                                                        description: e.target.value
                                                    }),
                                                className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all resize-none",
                                                placeholder: "বিস্তারিত বিবরণ",
                                                rows: "3"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2848,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2846,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                                children: "ছবি"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2858,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "entryImageUpload",
                                                type: "file",
                                                accept: "image/*",
                                                onChange: handleImageChange,
                                                className: "hidden"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2859,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                htmlFor: "entryImageUpload",
                                                className: "flex items-center justify-center gap-3 w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#0F3A47] hover:bg-gray-50 transition-all cursor-pointer group",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#0F3A47] to-[#1a5a6b] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                className: "w-8 h-8 text-white",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                viewBox: "0 0 24 24",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    strokeLinecap: "round",
                                                                    strokeLinejoin: "round",
                                                                    strokeWidth: "2",
                                                                    d: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                    lineNumber: 2873,
                                                                    columnNumber: 49
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 2872,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                            lineNumber: 2871,
                                                            columnNumber: 41
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-gray-700 font-semibold mb-1",
                                                            children: "ছবি আপলোড করুন"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                            lineNumber: 2876,
                                                            columnNumber: 41
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-gray-500 text-sm",
                                                            children: "ক্লিক করুন (সর্বোচ্চ ৫MB)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/dashboard/categories/page.jsx",
                                                            lineNumber: 2877,
                                                            columnNumber: 41
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2870,
                                                    columnNumber: 37
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2866,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            imagePreview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-semibold text-gray-700 mb-3",
                                                        children: "ইমেজ প্রিভিউ:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2882,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                        src: imagePreview,
                                                        alt: "Preview",
                                                        className: "w-full h-64 object-cover rounded-lg"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 2883,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2881,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2857,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-3 pt-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: uploading,
                                                className: "flex-1 bg-[#0F3A47] text-white px-8 py-3.5 rounded-xl hover:bg-[#0D3140] transition-all disabled:opacity-50 font-semibold shadow-lg",
                                                children: uploading ? 'প্রসেসিং...' : editingEntry ? '✓ আপডেট করুন' : '+ এন্ট্রি যুক্ত করুন'
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2889,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            editingEntry && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setEditingEntry(null);
                                                    setEntryForm({
                                                        categoryId: '',
                                                        categoryName: '',
                                                        subcategoryName: '',
                                                        name: '',
                                                        image: null,
                                                        designation: '',
                                                        qualification: '',
                                                        address: '',
                                                        phone: '',
                                                        email: '',
                                                        description: '',
                                                        status: 'active',
                                                        // Reset all entry type flags
                                                        isMarketRate: false,
                                                        isTouristPlace: false,
                                                        isHouseRental: false,
                                                        isFireService: false,
                                                        isHospital: false,
                                                        isBusService: false,
                                                        isJob: false,
                                                        isEntrepreneur: false,
                                                        isProperty: false,
                                                        isElectricityOffice: false,
                                                        isTrainService: false,
                                                        isCourierService: false,
                                                        isDiagnosticCenter: false,
                                                        isTeacher: false,
                                                        isMunicipalService: false,
                                                        isBloodService: false,
                                                        isPoliceStation: false,
                                                        isHotel: false,
                                                        isRestaurant: false,
                                                        isProduct: false
                                                    });
                                                    setImagePreview(null);
                                                },
                                                className: "flex-1 bg-gray-100 text-gray-700 px-8 py-3.5 rounded-xl hover:bg-gray-200 transition-all font-semibold",
                                                children: "✕ বাতিল করুন"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2897,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2888,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2720,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2697,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold text-gray-900 mb-4",
                                children: "🔍 ফিল্টার"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2949,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: selectedCategory || '',
                                        onChange: (e)=>{
                                            setSelectedCategory(e.target.value);
                                            setSelectedSubcategory('');
                                        },
                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "সকল ক্যাটাগরি"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2959,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: cat._id,
                                                    children: cat.name
                                                }, cat._id, false, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2961,
                                                    columnNumber: 37
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2951,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: selectedSubcategory,
                                        onChange: (e)=>setSelectedSubcategory(e.target.value),
                                        className: "w-full text-gray-900 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F3A47] focus:border-[#0F3A47] transition-all",
                                        disabled: !selectedCategory,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "সকল সাবক্যাটাগরি"
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2970,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            selectedCategory && categories.find((c)=>c._id === selectedCategory)?.subcategories?.map((sub, idx)=>{
                                                const subName = typeof sub === 'string' ? sub : sub.name;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: subName,
                                                    children: subName
                                                }, idx, false, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2974,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0));
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2964,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2950,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2948,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold text-gray-900",
                                        children: "📝 সকল এন্ট্রি"
                                    }, void 0, false, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2984,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bg-[#0F3A47] text-white px-4 py-2 rounded-full text-sm font-bold",
                                        children: [
                                            "মোট: ",
                                            filteredEntries.length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2985,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2983,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            filteredEntries.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center py-20 text-gray-500",
                                children: "কোন এন্ট্রি পাওয়া যায়নি"
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2990,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
                                children: filteredEntries.map((entry)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-2 border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all",
                                        children: [
                                            entry.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-48 bg-gray-200",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: entry.image,
                                                    alt: entry.name,
                                                    className: "w-full h-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/dashboard/categories/page.jsx",
                                                    lineNumber: 2997,
                                                    columnNumber: 49
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 2996,
                                                columnNumber: 45
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start justify-between mb-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-lg font-bold text-gray-900",
                                                                        children: entry.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3003,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    entry.designation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm text-gray-600",
                                                                        children: entry.designation
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3005,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3002,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: 'px-3 py-1 rounded-full text-xs font-bold ' + (entry.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'),
                                                                children: entry.status === 'active' ? '✓' : '✕'
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3008,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 3001,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-1 mb-4 text-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "ক্যাটাগরি:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3016,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    entry.categoryName
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3015,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "সাবক্যাটাগরি:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3019,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    entry.subcategoryName
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3018,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            entry.qualification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "যোগ্যতা:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3023,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    entry.qualification
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3022,
                                                                columnNumber: 53
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            entry.phone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "ফোন:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3028,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    entry.phone
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3027,
                                                                columnNumber: 53
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            entry.address && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600 line-clamp-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold",
                                                                        children: "ঠিকানা:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                        lineNumber: 3033,
                                                                        columnNumber: 57
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    " ",
                                                                    entry.address
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3032,
                                                                columnNumber: 53
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 3014,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: async ()=>{
                                                                    // All entries can now be edited from the dashboard
                                                                    setEditingEntry(entry);
                                                                    setEntryForm({
                                                                        categoryId: entry.categoryId,
                                                                        categoryName: entry.categoryName,
                                                                        subcategoryName: entry.subcategoryName,
                                                                        name: entry.name,
                                                                        image: null,
                                                                        designation: entry.designation || '',
                                                                        qualification: entry.qualification || '',
                                                                        address: entry.address || '',
                                                                        phone: entry.phone || '',
                                                                        email: entry.email || '',
                                                                        description: entry.description || '',
                                                                        status: entry.status,
                                                                        // Store entry type flags for update operation
                                                                        isMarketRate: entry.isMarketRate,
                                                                        isTouristPlace: entry.isTouristPlace,
                                                                        isHouseRental: entry.isHouseRental,
                                                                        isFireService: entry.isFireService,
                                                                        isHospital: entry.isHospital,
                                                                        isBusService: entry.isBusService,
                                                                        isJob: entry.isJob,
                                                                        isEntrepreneur: entry.isEntrepreneur,
                                                                        isProperty: entry.isProperty,
                                                                        isElectricityOffice: entry.isElectricityOffice,
                                                                        isTrainService: entry.isTrainService,
                                                                        isCourierService: entry.isCourierService,
                                                                        isDiagnosticCenter: entry.isDiagnosticCenter,
                                                                        isTeacher: entry.isTeacher,
                                                                        isMunicipalService: entry.isMunicipalService,
                                                                        isBloodService: entry.isBloodService,
                                                                        isPoliceStation: entry.isPoliceStation,
                                                                        isHotel: entry.isHotel,
                                                                        isRestaurant: entry.isRestaurant,
                                                                        isProduct: entry.isProduct
                                                                    });
                                                                    setImagePreview(entry.image);
                                                                    window.scrollTo({
                                                                        top: 0,
                                                                        behavior: 'smooth'
                                                                    });
                                                                },
                                                                className: "flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold",
                                                                children: "✏️ এডিট"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3038,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>handleDeleteEntry(entry._id),
                                                                className: "flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all text-sm font-semibold",
                                                                children: "🗑️ ডিলিট"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                                lineNumber: 3084,
                                                                columnNumber: 49
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                                        lineNumber: 3037,
                                                        columnNumber: 45
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                                lineNumber: 3000,
                                                columnNumber: 41
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, entry._id, true, {
                                        fileName: "[project]/app/dashboard/categories/page.jsx",
                                        lineNumber: 2994,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/app/dashboard/categories/page.jsx",
                                lineNumber: 2992,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/dashboard/categories/page.jsx",
                        lineNumber: 2982,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/app/dashboard/categories/page.jsx",
        lineNumber: 2243,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CategoriesPage, "mutRVIqDcAsyiOFJdCdhn2Sr8y8=");
_c = CategoriesPage;
const __TURBOPACK__default__export__ = CategoriesPage;
var _c;
__turbopack_context__.k.register(_c, "CategoriesPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1624c27f._.js.map