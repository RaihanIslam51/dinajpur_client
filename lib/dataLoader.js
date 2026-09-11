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
 */

import { cacheManager, CacheStrategy, Priority } from './cacheManager';

// API Configuration
const getBaseUrl = () => {
    let url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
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

// Endpoint definitions with metadata
export const ENDPOINTS = {
    // Critical data (Priority 1) - Must load immediately
    CATEGORIES: {
        url: '/api/categories',
        priority: Priority.CRITICAL,
        strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: ['categories', 'core'],
        batch: 'critical'
    },
    BANNERS: {
        url: '/api/banners',
        priority: Priority.CRITICAL,
        strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: ['banners', 'core'],
        batch: 'critical'
    },
    FEATURED: {
        url: '/api/featured',
        priority: Priority.CRITICAL,
        strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: ['featured', 'core'],
        batch: 'critical'
    },
    CATEGORY_ENTRIES: {
        url: '/api/categories/entries/all?status=active',
        priority: Priority.CRITICAL,
        strategy: CacheStrategy.STALE_WHILE_REVALIDATE,
        ttl: Infinity,
        tags: ['entries', 'core'],
        batch: 'critical'
    },

    // High priority data (Priority 2) - Load soon
    HOSPITALS: {
        url: '/api/hospitals',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000, // 24 hours
        tags: ['hospitals', 'services'],
        batch: 'services-1'
    },
    HOTELS: {
        url: '/api/hotels',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: ['hotels', 'services'],
        batch: 'services-1'
    },
    RESTAURANTS: {
        url: '/api/restaurants',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: ['restaurants', 'services'],
        batch: 'services-1'
    },
    BUS_SERVICES: {
        url: '/api/bus-services',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000, // 12 hours
        tags: ['transport', 'services'],
        batch: 'services-1'
    },
    TRAIN_SERVICES: {
        url: '/api/train-services',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: ['transport', 'services'],
        batch: 'services-1'
    },
    BLOOD_SERVICES: {
        url: '/api/blood-services',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: ['blood', 'emergency'],
        batch: 'services-2'
    },
    FIRE_SERVICES: {
        url: '/api/fire-services',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: Infinity,
        tags: ['fire', 'emergency'],
        batch: 'services-2'
    },
    POLICE_STATIONS: {
        url: '/api/police-stations',
        priority: Priority.HIGH,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: Infinity,
        tags: ['police', 'emergency'],
        batch: 'services-2'
    },

    // Medium priority data (Priority 3) - Load in background
    DIAGNOSTIC_CENTERS: {
        url: '/api/diagnostic-centers',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: ['diagnostic', 'health'],
        batch: 'services-3'
    },
    COURIER_SERVICES: {
        url: '/api/courier-services',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 24 * 60 * 60 * 1000,
        tags: ['courier', 'services'],
        batch: 'services-3'
    },
    TEACHERS: {
        url: '/api/teachers',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000, // 7 days
        tags: ['teachers', 'education'],
        batch: 'services-3'
    },
    JOBS: {
        url: '/api/jobs',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000, // 6 hours
        tags: ['jobs', 'listings'],
        batch: 'services-4'
    },
    PROPERTIES: {
        url: '/api/properties',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: ['properties', 'listings'],
        batch: 'services-4'
    },
    HOUSE_RENTALS: {
        url: '/api/house-rentals',
        priority: Priority.MEDIUM,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 12 * 60 * 60 * 1000,
        tags: ['rentals', 'listings'],
        batch: 'services-4'
    },

    // Low priority data (Priority 4) - Load when idle
    MARKET_RATES: {
        url: '/api/market-rates',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 1 * 60 * 60 * 1000, // 1 hour
        tags: ['market', 'listings'],
        batch: 'services-5'
    },
    TOURIST_PLACES: {
        url: '/api/tourist-places',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: ['tourism', 'info'],
        batch: 'services-5'
    },
    ENTREPRENEURS: {
        url: '/api/entrepreneurs',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 7 * 24 * 60 * 60 * 1000,
        tags: ['entrepreneurs', 'business'],
        batch: 'services-5'
    },
    MUNICIPAL_SERVICES: {
        url: '/api/municipal-services',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: Infinity,
        tags: ['municipal', 'services'],
        batch: 'services-5'
    },
    ELECTRICITY_OFFICES: {
        url: '/api/electricity-offices',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: Infinity,
        tags: ['electricity', 'utilities'],
        batch: 'services-5'
    },
    PRODUCTS: {
        url: '/api/products',
        priority: Priority.LOW,
        strategy: CacheStrategy.CACHE_FIRST,
        ttl: 6 * 60 * 60 * 1000,
        tags: ['products', 'listings'],
        batch: 'services-5'
    }
};

class DataLoader {
    constructor() {
        this.loadingState = new Map();
        this.progressCallbacks = [];
        this.totalEndpoints = Object.keys(ENDPOINTS).length;
        this.loadedEndpoints = 0;
    }

    /**
     * Fetch data from API
     */
    async fetchData(endpoint) {
        const cleanPath = endpoint.url.startsWith('/api') ? endpoint.url.substring(4) : endpoint.url;
        const formattedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
        const url = `${getBaseUrl()}${formattedPath}`;
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);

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
     */
    async loadEndpoint(key, endpoint, options = {}) {
        const cacheKey = `endpoint_${endpoint.url}`;
        
        try {
            this.loadingState.set(key, 'loading');
            
            const data = await cacheManager.get(cacheKey, {
                strategy: endpoint.strategy,
                ttl: endpoint.ttl,
                priority: endpoint.priority,
                tags: endpoint.tags,
                fetchFn: async () => await this.fetchData(endpoint)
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
     */
    async loadAll(options = {}) {
        const {
            onProgress = null,
            parallel = true
        } = options;

        if (onProgress) {
            this.progressCallbacks.push(onProgress);
        }

        console.log('🚀 Starting professional data loading system...');
        const startTime = performance.now();

        // Group endpoints by priority
        const priorityGroups = {
            [Priority.CRITICAL]: [],
            [Priority.HIGH]: [],
            [Priority.MEDIUM]: [],
            [Priority.LOW]: []
        };

        Object.entries(ENDPOINTS).forEach(([key, endpoint]) => {
            priorityGroups[endpoint.priority].push({ key, endpoint });
        });

        const results = {
            critical: [],
            high: [],
            medium: [],
            low: []
        };

        // Load Priority 1 (CRITICAL) - Wait for completion
        console.log('🎯 Loading CRITICAL data (Priority 1)...');
        results.critical = await this.loadBatch(
            priorityGroups[Priority.CRITICAL],
            parallel
        );

        // Load Priority 2 (HIGH) - Wait for completion
        console.log('📦 Loading HIGH priority data (Priority 2)...');
        results.high = await this.loadBatch(
            priorityGroups[Priority.HIGH],
            parallel
        );

        // Load Priority 3 (MEDIUM) - Parallel, don't wait
        console.log('🌐 Loading MEDIUM priority data (Priority 3)...');
        this.loadBatch(priorityGroups[Priority.MEDIUM], parallel).then(res => {
            results.medium = res;
            console.log('✅ MEDIUM priority data loaded');
        });

        // Load Priority 4 (LOW) - Background, when idle
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                console.log('⏱️ Loading LOW priority data (Priority 4) when idle...');
                this.loadBatch(priorityGroups[Priority.LOW], parallel).then(res => {
                    results.low = res;
                    console.log('✅ LOW priority data loaded');
                });
            });
        } else {
            setTimeout(() => {
                console.log('⏱️ Loading LOW priority data (Priority 4)...');
                this.loadBatch(priorityGroups[Priority.LOW], parallel).then(res => {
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
     */
    async loadBatch(endpoints, parallel = true) {
        if (parallel) {
            return await Promise.allSettled(
                endpoints.map(({ key, endpoint }) => 
                    this.loadEndpoint(key, endpoint)
                )
            ).then(results => 
                results.map(r => r.status === 'fulfilled' ? r.value : r.reason)
            );
        } else {
            const results = [];
            for (const { key, endpoint } of endpoints) {
                const result = await this.loadEndpoint(key, endpoint);
                results.push(result);
            }
            return results;
        }
    }

    /**
     * Notify progress
     */
    notifyProgress() {
        const progress = (this.loadedEndpoints / this.totalEndpoints) * 100;
        
        this.progressCallbacks.forEach(callback => {
            callback({
                loaded: this.loadedEndpoints,
                total: this.totalEndpoints,
                percentage: Math.round(progress)
            });
        });
    }

    /**
     * Log statistics
     */
    logStatistics(results) {
        const stats = cacheManager.getStats();
        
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
     */
    async reload(endpointKey, forceRefresh = false) {
        const endpoint = ENDPOINTS[endpointKey];
        if (!endpoint) {
            console.error(`Unknown endpoint: ${endpointKey}`);
            return null;
        }

        if (forceRefresh) {
            const cacheKey = `endpoint_${endpoint.url}`;
            cacheManager.delete(cacheKey);
        }

        return await this.loadEndpoint(endpointKey, endpoint);
    }

    /**
     * Reload all endpoints with specific tags
     */
    async reloadByTags(tags, forceRefresh = false) {
        if (forceRefresh) {
            cacheManager.invalidateByTags(tags);
        }

        const matchingEndpoints = Object.entries(ENDPOINTS)
            .filter(([_, endpoint]) => 
                endpoint.tags.some(tag => tags.includes(tag))
            );

        const results = await Promise.allSettled(
            matchingEndpoints.map(([key, endpoint]) => 
                this.loadEndpoint(key, endpoint)
            )
        );

        return results.map(r => r.status === 'fulfilled' ? r.value : r.reason);
    }

    /**
     * Get loading state
     */
    getLoadingState(key) {
        return this.loadingState.get(key) || 'idle';
    }

    /**
     * Check if all critical data is loaded
     */
    isCriticalDataLoaded() {
        const criticalEndpoints = Object.entries(ENDPOINTS)
            .filter(([_, endpoint]) => endpoint.priority === Priority.CRITICAL)
            .map(([key, _]) => key);

        return criticalEndpoints.every(key => 
            this.loadingState.get(key) === 'success'
        );
    }
}

// Create singleton instance
export const dataLoader = new DataLoader();

// Export utility functions
export const loadAllData = (options) => dataLoader.loadAll(options);
export const reloadEndpoint = (key, force) => dataLoader.reload(key, force);
export const reloadByTags = (tags, force) => dataLoader.reloadByTags(tags, force);
export const isCriticalDataLoaded = () => dataLoader.isCriticalDataLoaded();

// Make available globally for debugging
if (typeof window !== 'undefined') {
    window.dataLoader = {
        loadAll: loadAllData,
        reload: reloadEndpoint,
        reloadByTags,
        instance: dataLoader,
        endpoints: ENDPOINTS
    };
}
