(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/imageUpload.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Utility function for uploading images to imgbb.com
 * @param {File[]} files - Array of files to upload
 * @returns {Promise<string[]>} - Array of uploaded image URLs
 */ __turbopack_context__.s([
    "uploadImagesToImgbb",
    ()=>uploadImagesToImgbb
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const uploadImagesToImgbb = async (files)=>{
    const uploadedUrls = [];
    for (const file of files){
        try {
            // Convert file to base64
            const base64 = await new Promise((resolve, reject)=>{
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = ()=>resolve(reader.result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
                reader.onerror = (error)=>reject(error);
            });
            // Upload to imgbb
            const formDataUpload = new FormData();
            formDataUpload.append('key', ("TURBOPACK compile-time value", "e53924c2208c2712b5645b88404037e6"));
            formDataUpload.append('image', base64);
            const response = await fetch('https://api.imgbb.com/1/upload', {
                method: 'POST',
                body: formDataUpload
            });
            if (!response.ok) {
                const errorText = await response.text();
                console.error('imgbb API error:', response.status, errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Expected JSON but got:', contentType, text.substring(0, 100));
                throw new Error('imgbb response is not JSON');
            }
            const data = await response.json();
            if (data.success) {
                uploadedUrls.push(data.data.url);
                console.log('✅ Image uploaded to imgbb:', data.data.url);
            } else {
                console.error('❌ imgbb upload failed:', data);
                throw new Error(data.error?.message || 'Image upload failed');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    }
    return uploadedUrls;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * API utility functions for the Dinajpur City portal
 */ // Get the API base URL from environment variables
__turbopack_context__.s([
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
    "getApiBaseUrl",
    ()=>getApiBaseUrl,
    "safeJsonResponse",
    ()=>safeJsonResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const getApiBaseUrl = ()=>{
    return ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
};
const apiCall = async (endpoint, options = {})=>{
    const baseUrl = getApiBaseUrl();
    const url = `${baseUrl}${endpoint}`;
    // Don't set Content-Type for FormData - let browser set it with boundary
    const isFormData = options.body instanceof FormData;
    const defaultOptions = {
        headers: isFormData ? {
            ...options.headers
        } : {
            'Content-Type': 'application/json',
            ...options.headers
        },
        // Mobile-friendly options
        signal: AbortSignal.timeout(20000),
        mode: 'cors',
        credentials: 'omit',
        cache: 'default'
    };
    try {
        console.log('[API] Fetching:', url);
        const response = await fetch(url, {
            ...defaultOptions,
            ...options
        });
        console.log('[API] Response status:', response.status, 'from:', url);
        // Create a safe response wrapper that handles JSON parsing errors
        const safeResponse = {
            ...response,
            async json () {
                // Check if response is OK
                if (!response.ok) {
                    let errorText;
                    try {
                        const cloned = response.clone();
                        errorText = await cloned.text();
                    } catch  {
                        errorText = 'Could not read error response';
                    }
                    console.error('HTTP error:', response.status, response.statusText);
                    console.error('Error response preview:', errorText.substring(0, 300));
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                // Check content-type
                const contentType = response.headers.get('content-type');
                if (!contentType || !contentType.includes('application/json')) {
                    let text;
                    try {
                        const cloned = response.clone();
                        text = await cloned.text();
                    } catch  {
                        text = 'Could not read response';
                    }
                    console.error('Expected JSON but got content-type:', contentType);
                    console.error('Response preview:', text.substring(0, 300));
                    throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                }
                // Safe to parse as JSON
                return response.json();
            }
        };
        return safeResponse;
    } catch (error) {
        console.error('[API] Fetch error:', {
            url,
            message: error.message,
            name: error.name,
            isTimeout: error.name === 'AbortError' || error.name === 'TimeoutError'
        });
        // For timeout errors on mobile, retry once with longer timeout
        if (error.name === 'AbortError' || error.name === 'TimeoutError') {
            console.log('[API] Timeout detected, retrying with extended timeout...');
            try {
                const retryOptions = {
                    ...defaultOptions,
                    ...options,
                    signal: AbortSignal.timeout(30000)
                };
                const retryResponse = await fetch(url, retryOptions);
                console.log('[API] Retry successful:', retryResponse.status);
                // Also wrap the retry response with safe JSON parsing
                const safeRetryResponse = {
                    ...retryResponse,
                    async json () {
                        if (!retryResponse.ok) {
                            let errorText;
                            try {
                                const cloned = retryResponse.clone();
                                errorText = await cloned.text();
                            } catch  {
                                errorText = 'Could not read error response';
                            }
                            console.error('HTTP error (retry):', retryResponse.status, retryResponse.statusText);
                            console.error('Error response preview:', errorText.substring(0, 300));
                            throw new Error(`HTTP error! status: ${retryResponse.status}`);
                        }
                        const contentType = retryResponse.headers.get('content-type');
                        if (!contentType || !contentType.includes('application/json')) {
                            let text;
                            try {
                                const cloned = retryResponse.clone();
                                text = await cloned.text();
                            } catch  {
                                text = 'Could not read response';
                            }
                            console.error('Expected JSON but got content-type (retry):', contentType);
                            console.error('Response preview:', text.substring(0, 300));
                            throw new Error(`Response is not JSON. Content-Type: ${contentType || 'missing'}`);
                        }
                        return retryResponse.json();
                    }
                };
                return safeRetryResponse;
            } catch (retryError) {
                console.error('[API] Retry failed:', retryError.message);
                throw retryError;
            }
        }
        throw error;
    }
};
const apiGet = async (endpoint)=>{
    const response = await apiCall(endpoint);
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API GET error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiPost = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'POST',
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API POST error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiPut = async (endpoint, data)=>{
    const response = await apiCall(endpoint, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API PUT error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const apiDelete = async (endpoint)=>{
    const response = await apiCall(endpoint, {
        method: 'DELETE'
    });
    if (!response.ok) {
        const errorText = await response.text();
        console.error('API DELETE error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
};
const safeJsonResponse = async (response)=>{
    if (!response.ok) {
        let errorText;
        try {
            errorText = await response.text();
        } catch  {
            errorText = 'Could not read error response';
        }
        console.error('HTTP error:', response.status, response.statusText, errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
        let text;
        try {
            text = await response.text();
        } catch  {
            text = 'Could not read response';
        }
        console.error('Expected JSON but got:', contentType, text.substring(0, 200));
        throw new Error('Response is not JSON');
    }
    return response.json();
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/app/category/[slug]/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TouristPlaces$2f$TouristPlacesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/TouristPlaces/TouristPlacesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$HouseRentals$2f$HouseRentalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/HouseRentals/HouseRentalsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$FireServices$2f$FireServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/FireServices/FireServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hospitals$2f$HospitalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Hospitals/HospitalsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BusServices$2f$BusServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/BusServices/BusServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Jobs$2f$JobsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Jobs/JobsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Entrepreneurs$2f$EntrepreneursDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Entrepreneurs/EntrepreneursDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MarketRates$2f$MarketRatesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/MarketRates/MarketRatesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Properties$2f$PropertiesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Properties/PropertiesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$ElectricityOffices$2f$ElectricityOfficeDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/ElectricityOffices/ElectricityOfficeDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TrainServices$2f$TrainServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/TrainServices/TrainServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$CourierServices$2f$CourierServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/CourierServices/CourierServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$DiagnosticCenters$2f$DiagnosticCentersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/DiagnosticCenters/DiagnosticCentersDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Teachers$2f$TeachersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Teachers/TeachersDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MunicipalServices$2f$MunicipalServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/MunicipalServices/MunicipalServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Restaurants$2f$RestaurantsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Restaurants/RestaurantsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hotels$2f$HotelsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Hotels/HotelsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$PoliceStations$2f$PoliceStationsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/PoliceStations/PoliceStationsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BloodServices$2f$BloodServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/BloodServices/BloodServicesDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Products$2f$ProductsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Products/ProductsDisplay.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Category$2f$CategoryDetailPage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Components/Category/CategoryDetailPage.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function Page() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const categorySlug = params?.slug || '';
    // Decode the slug to get the actual category name
    const categoryName = decodeURIComponent(categorySlug).replace(/-/g, ' ').trim();
    // Check if this is the tourist places category
    const isTouristPlacesCategory = categoryName === 'দর্শনীয় স্থান' || categorySlug === 'দর্শনীয়-স্থান' || categorySlug === '%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%E0%A7%80%E0%A7%9F-%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8';
    // Check if this is the house rentals category
    const isHouseRentalsCategory = categoryName === 'বাসা ভাড়া' || categorySlug === 'বাসা-ভাড়া' || categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A6%BE-%E0%A6%AD%E0%A6%BE%E0%A7%9C%E0%A6%BE';
    // Check if this is the fire service category
    const isFireServiceCategory = categoryName === 'ফায়ার সার্ভিস' || categorySlug === 'ফায়ার-সার্ভিস' || categorySlug === '%E0%A6%AB%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BF%E0%A6%B8';
    // Check if this is the hospital category
    const isHospitalCategory = categoryName === 'হাসপাতাল' || categorySlug === 'হাসপাতাল' || categorySlug === '%E0%A6%B9%E0%A6%BE%E0%A6%B8%E0%A6%AA%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B2';
    // Check if this is the bus service category
    const isBusServiceCategory = categoryName === 'বাস সেবা' || categorySlug === 'বাস-সেবা' || categorySlug === '%E0%A6%AC%E0%A6%BE%E0%A6%B8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the job category
    const isJobCategory = categoryName === 'চাকরি তথ্য' || categorySlug === 'চাকরি-তথ্য' || categorySlug === '%E0%A6%9A%E0%A6%BE%E0%A6%95%E0%A6%B0%E0%A6%BF-%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF';
    // Check if this is the entrepreneur category
    const isEntrepreneurCategory = categoryName === 'উদ্যোক্তা কর্নার' || categorySlug === 'উদ্যোক্তা-কর্নার' || categorySlug === '%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BE-%E0%A6%95%E0%A6%B0%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%B0';
    // Check if this is the market rates category
    const isMarketRatesCategory = categoryName === 'আজকের বাজার দর' || categorySlug === 'আজকের-বাজার-দর' || categorySlug === '%E0%A6%86%E0%A6%9C%E0%A6%95%E0%A7%87%E0%A6%B0-%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0-%E0%A6%A6%E0%A6%B0';
    // Check if this is the properties category
    const isPropertiesCategory = categoryName === 'ফ্ল্যাট ও জমি' || categorySlug === 'ফ্ল্যাট-ও-জমি' || categorySlug === '%E0%A6%AB%E0%A7%8D%E0%A6%B2%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9F-%E0%A6%93-%E0%A6%9C%E0%A6%AE%E0%A6%BF';
    // Check if this is the electricity office category
    const isElectricityOfficeCategory = categoryName === 'বিদ্যুৎ অফিস' || categorySlug === 'বিদ্যুৎ-অফিস' || categorySlug === '%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%81%E0%A6%A4%E0%A7%8D-%E0%A6%85%E0%A6%AB%E0%A6%BF%E0%A6%B8';
    // Check if this is the train service category
    const isTrainServiceCategory = categoryName === 'ট্রেন সেবা' || categorySlug === 'ট্রেন-সেবা' || categorySlug === '%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%A8-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the courier service category
    const isCourierServiceCategory = categoryName === 'কুরিয়ার সেবা' || categorySlug === 'কুরিয়ার-সেবা' || categorySlug === '%E0%A6%95%E0%A7%81%E0%A6%B0%E0%A6%BF%E0%A7%9F%E0%A6%BE%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the diagnostic center category
    const isDiagnosticCenterCategory = categoryName === 'ডায়াগনস্টিক সেন্টার' || categorySlug === 'ডায়াগনস্টিক-সেন্টার' || categorySlug === '%E0%A6%A1%E0%A6%BE%E0%A7%9F%E0%A6%BE%E0%A6%97%E0%A6%A8%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A6%BF%E0%A6%95-%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0';
    // Check if this is the teacher category
    const isTeacherCategory = categoryName === 'শিক্ষক তালিকা' || categorySlug === 'শিক্ষক-তালিকা' || categorySlug === '%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%95-%E0%A6%A4%E0%A6%BE%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A6%BE';
    // Check if this is the municipal services category
    const isMunicipalServicesCategory = categoryName === 'পৌর সেবা' || categorySlug === 'পৌর-সেবা' || categorySlug === '%E0%A6%AA%E0%A7%8C%E0%A6%B0-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the restaurant category
    const isRestaurantCategory = categoryName === 'রেস্টুরেন্ট' || categorySlug === 'রেস্টুরেন্ট' || categorySlug === '%E0%A6%B0%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%81%E0%A6%B0%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F';
    // Check if this is the hotels category
    const isHotelsCategory = categoryName === 'হোটেল' || categorySlug === 'হোটেল' || categorySlug === '%E0%A6%B9%E0%A7%8B%E0%A6%9F%E0%A7%87%E0%A6%B2';
    // Check if this is the police stations category
    const isPoliceStationsCategory = categoryName === 'থানা পুলিশ' || categorySlug === 'থানা-পুলিশ' || categorySlug === '%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%BE-%E0%A6%AA%E0%A7%81%E0%A6%B2%E0%A6%BF%E0%A6%B6';
    // Check if this is the blood services category
    const isBloodServicesCategory = categoryName === 'রক্ত সেবা' || categorySlug === 'রক্ত-সেবা' || categorySlug === '%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%A4-%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A6%BE';
    // Check if this is the products/shopping category
    const isProductsCategory = categoryName === 'কেনাকাটা' || categorySlug === 'কেনাকাটা' || categorySlug === '%E0%A6%95%E0%A7%87%E0%A6%A8%E0%A6%BE%E0%A6%95%E0%A6%BE%E0%A6%9F%E0%A6%BE';
    // Render specialized components
    if (isTouristPlacesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TouristPlaces$2f$TouristPlacesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 137,
            columnNumber: 16
        }, this);
    }
    if (isHouseRentalsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$HouseRentals$2f$HouseRentalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 141,
            columnNumber: 16
        }, this);
    }
    if (isFireServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$FireServices$2f$FireServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 145,
            columnNumber: 16
        }, this);
    }
    if (isHospitalCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hospitals$2f$HospitalsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 149,
            columnNumber: 16
        }, this);
    }
    if (isBusServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BusServices$2f$BusServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 153,
            columnNumber: 16
        }, this);
    }
    if (isJobCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Jobs$2f$JobsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 157,
            columnNumber: 16
        }, this);
    }
    if (isEntrepreneurCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Entrepreneurs$2f$EntrepreneursDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 161,
            columnNumber: 16
        }, this);
    }
    if (isMarketRatesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MarketRates$2f$MarketRatesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 165,
            columnNumber: 16
        }, this);
    }
    if (isPropertiesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Properties$2f$PropertiesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 169,
            columnNumber: 16
        }, this);
    }
    if (isElectricityOfficeCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$ElectricityOffices$2f$ElectricityOfficeDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 173,
            columnNumber: 16
        }, this);
    }
    if (isTrainServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$TrainServices$2f$TrainServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 177,
            columnNumber: 16
        }, this);
    }
    if (isCourierServiceCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$CourierServices$2f$CourierServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 181,
            columnNumber: 16
        }, this);
    }
    if (isDiagnosticCenterCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$DiagnosticCenters$2f$DiagnosticCentersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 185,
            columnNumber: 16
        }, this);
    }
    if (isTeacherCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Teachers$2f$TeachersDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 189,
            columnNumber: 16
        }, this);
    }
    if (isMunicipalServicesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$MunicipalServices$2f$MunicipalServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 193,
            columnNumber: 16
        }, this);
    }
    if (isRestaurantCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Restaurants$2f$RestaurantsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 197,
            columnNumber: 16
        }, this);
    }
    if (isHotelsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Hotels$2f$HotelsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 201,
            columnNumber: 16
        }, this);
    }
    if (isPoliceStationsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$PoliceStations$2f$PoliceStationsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 205,
            columnNumber: 16
        }, this);
    }
    if (isBloodServicesCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$BloodServices$2f$BloodServicesDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 209,
            columnNumber: 16
        }, this);
    }
    if (isProductsCategory) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Products$2f$ProductsDisplay$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/app/category/[slug]/page.jsx",
            lineNumber: 213,
            columnNumber: 16
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Components$2f$Category$2f$CategoryDetailPage$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/app/category/[slug]/page.jsx",
        lineNumber: 216,
        columnNumber: 12
    }, this);
}
_s(Page, "+jVsTcECDRo3yq2d7EQxlN9Ixog=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = Page;
var _c;
__turbopack_context__.k.register(_c, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_370870b5._.js.map