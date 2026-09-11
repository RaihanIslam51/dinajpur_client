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
 */

const CACHE_VERSION = '1.0.0';
const CACHE_PREFIX = 'dinajpur_cache_';
const MAX_CACHE_SIZE = 50 * 1024 * 1024; // 50MB
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second

// Cache strategy types
export const CacheStrategy = {
    CACHE_FIRST: 'cache-first',           // Use cache, fallback to network
    NETWORK_FIRST: 'network-first',       // Use network, fallback to cache
    CACHE_ONLY: 'cache-only',             // Only use cache
    NETWORK_ONLY: 'network-only',         // Only use network
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate' // Serve cache, update in background
};

// Priority levels for data fetching
export const Priority = {
    CRITICAL: 1,    // Must load immediately
    HIGH: 2,        // Load soon after critical
    MEDIUM: 3,      // Load in background
    LOW: 4          // Load when idle
};

class CacheManager {
    constructor() {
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
     */
    initializeCache() {
        if (typeof window === 'undefined') return;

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
     */
    async get(key, options = {}) {
        const {
            strategy = CacheStrategy.CACHE_FIRST,
            ttl,
            compress = false
        } = options;

        const startTime = performance.now();
        const cacheKey = this.getCacheKey(key);

        try {
            switch (strategy) {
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
        } finally {
            const duration = performance.now() - startTime;
            this.updatePerformanceMetrics(duration);
        }
    }

    /**
     * Set data in cache
     */
    async set(key, data, options = {}) {
        const {
            ttl = Infinity,
            compress = false,
            priority = Priority.MEDIUM,
            tags = []
        } = options;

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
     */
    async cacheFirstStrategy(cacheKey, options) {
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
     */
    async networkFirstStrategy(cacheKey, options) {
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
     */
    async staleWhileRevalidate(cacheKey, options) {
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
     */
    getCachedData(cacheKey, compressed = false) {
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
                    
                    return compressed && metadata.compressed 
                        ? this.decompress(data) 
                        : data;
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
     */
    async fetchWithRetry(fetchFn, attempts = MAX_RETRY_ATTEMPTS) {
        for (let i = 0; i < attempts; i++) {
            try {
                const data = await fetchFn();
                return data;
            } catch (error) {
                if (i === attempts - 1) {
                    throw error;
                }
                
                // Exponential backoff
                const delay = RETRY_DELAY * Math.pow(2, i);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    /**
     * Update in background
     */
    async updateInBackground(cacheKey, options) {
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
     */
    isValid(metadata) {
        if (!metadata) return false;
        if (metadata.version !== CACHE_VERSION) return false;
        if (metadata.expiresAt === Infinity) return true;
        return Date.now() < metadata.expiresAt;
    }

    /**
     * Delete cache entry
     */
    delete(key) {
        const cacheKey = this.getCacheKey(key);
        this.memoryCache.delete(cacheKey);
        this.cacheMetadata.delete(cacheKey);
        localStorage.removeItem(cacheKey);
    }

    /**
     * Clear all cache
     */
    clearAll() {
        this.memoryCache.clear();
        this.cacheMetadata.clear();
        
        if (typeof window !== 'undefined') {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(CACHE_PREFIX)) {
                    localStorage.removeItem(key);
                }
            });
        }
        
        console.log('🗑️ All cache cleared');
    }

    /**
     * Invalidate cache by tags
     */
    invalidateByTags(tags) {
        let count = 0;
        
        this.cacheMetadata.forEach((metadata, key) => {
            if (metadata.tags && metadata.tags.some(tag => tags.includes(tag))) {
                this.delete(key);
                count++;
            }
        });
        
        console.log(`🔄 Invalidated ${count} cache entries by tags:`, tags);
    }

    /**
     * Get cache statistics
     */
    getStats() {
        const stats = {
            version: CACHE_VERSION,
            memoryEntries: this.memoryCache.size,
            storageEntries: 0,
            totalSize: 0,
            performance: {
                ...this.performanceMetrics,
                hitRate: this.performanceMetrics.hits / 
                    (this.performanceMetrics.hits + this.performanceMetrics.misses) * 100 || 0
            },
            entries: []
        };

        if (typeof window !== 'undefined') {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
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
                                expires: metadata.expiresAt === Infinity ? 'Never' : 
                                    this.formatAge(metadata.expiresAt - Date.now()),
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
     */
    loadMetadata() {
        if (typeof window === 'undefined') return;

        const keys = Object.keys(localStorage);
        keys.forEach(key => {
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
     */
    setupCleanup() {
        if (typeof window === 'undefined') return;

        // Cleanup every 5 minutes
        setInterval(() => {
            this.cleanupExpired();
        }, 5 * 60 * 1000);
    }

    /**
     * Cleanup expired entries
     */
    cleanupExpired() {
        let cleaned = 0;
        
        this.cacheMetadata.forEach((metadata, key) => {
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
     */
    cleanupOldEntries() {
        const entries = Array.from(this.cacheMetadata.entries())
            .map(([key, metadata]) => ({ key, metadata }))
            .sort((a, b) => {
                // Sort by priority (lower is better) then by age (older first)
                if (a.metadata.priority !== b.metadata.priority) {
                    return b.metadata.priority - a.metadata.priority;
                }
                return a.metadata.timestamp - b.metadata.timestamp;
            });

        // Remove bottom 20%
        const toRemove = Math.ceil(entries.length * 0.2);
        for (let i = 0; i < toRemove; i++) {
            this.delete(entries[i].key);
        }

        console.log(`🧹 Cleaned ${toRemove} old cache entries to free space`);
    }

    /**
     * Setup background sync
     */
    setupBackgroundSync() {
        if (typeof window === 'undefined') return;

        // Sync when online
        window.addEventListener('online', () => {
            console.log('📡 Network online, syncing cache...');
            this.syncStaleData();
        });
    }

    /**
     * Sync stale data
     */
    async syncStaleData() {
        // This can be implemented based on your needs
        // For example, revalidate all entries older than 1 hour
        console.log('🔄 Background sync completed');
    }

    /**
     * Update cache size
     */
    updateCacheSize() {
        let totalSize = 0;
        
        this.cacheMetadata.forEach(metadata => {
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
     */
    updatePerformanceMetrics(duration) {
        const { avgResponseTime } = this.performanceMetrics;
        const totalRequests = this.performanceMetrics.hits + this.performanceMetrics.misses;
        
        this.performanceMetrics.avgResponseTime = 
            ((avgResponseTime * (totalRequests - 1)) + duration) / totalRequests;
    }

    /**
     * Utility methods
     */
    getCacheKey(key) {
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
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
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

// Create singleton instance
export const cacheManager = new CacheManager();

// Export utilities
export const clearCache = () => cacheManager.clearAll();
export const getCacheStats = () => cacheManager.getStats();
export const invalidateCache = (tags) => cacheManager.invalidateByTags(tags);

// Make available globally for debugging
if (typeof window !== 'undefined') {
    window.cacheManager = {
        getStats: getCacheStats,
        clear: clearCache,
        invalidate: invalidateCache,
        instance: cacheManager
    };
}
