// Service Worker for offline support and caching
const CACHE_NAME = 'saidpuire-v3';
const RUNTIME_CACHE = 'saidpuire-runtime-v3';
const STATIC_CACHE = 'saidpuire-static-v3';

// Cache critical resources on install
const PRECACHE_URLS = [
    '/',
    '/offline.html',
    '/manifest.json',
];

// Install event - cache critical resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            // Try to cache resources, but don't fail if some are missing
            return cache.addAll(PRECACHE_URLS).catch((error) => {
                console.warn('[SW] Some resources failed to cache during install:', error);
                // Cache individually to avoid failing on one bad URL
                return Promise.allSettled(
                    PRECACHE_URLS.map(url => 
                        cache.add(url).catch(err => {
                            console.warn(`[SW] Failed to cache ${url}:`, err);
                        })
                    )
                );
            });
        })
    );
    self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((name) => !['saidpuire-v3', 'saidpuire-runtime-v3', 'saidpuire-static-v3'].includes(name))
                    .map((name) => caches.delete(name))
            );
        })
    );
    self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    
    // Handle external API requests (dinajpur2.vercel.app)
    const isExternalAPI = url.hostname === 'dinajpur2.vercel.app' || url.pathname.startsWith('/api/');
    
    // Skip other cross-origin requests (not our API)
    if (!event.request.url.startsWith(self.location.origin) && !isExternalAPI) {
        return;
    }

    // API requests - network first with timeout, cache fallback (both internal and external API)
    if (url.pathname.startsWith('/api/') || url.hostname === 'dinajpur2.vercel.app') {
        event.respondWith(
            Promise.race([
                fetch(event.request, {
                    signal: AbortSignal.timeout(20000), // 20 second timeout for mobile networks
                    mode: 'cors',
                    credentials: 'omit'
                }),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Request timeout')), 20000)
                )
            ])
                .then((response) => {
                    // Only cache successful responses
                    if (response && response.ok) {
                        const responseToCache = response.clone();
                        caches.open(RUNTIME_CACHE).then((cache) => {
                            cache.put(event.request, responseToCache);
                        }).catch(() => {}); // Ignore cache errors
                    }
                    return response;
                })
                .catch((error) => {
                    console.log('[SW] API fetch failed, trying cache:', event.request.url, error);
                    // If network fails, try cache
                    return caches.match(event.request).then(cachedResponse => {
                        if (cachedResponse) {
                            console.log('[SW] Serving from cache:', event.request.url);
                            return cachedResponse;
                        }
                        // Return a basic error response instead of undefined
                        return new Response(JSON.stringify({ error: 'Network error and no cache available' }), {
                            status: 503,
                            headers: { 'Content-Type': 'application/json' }
                        });
                    });
                })
        );
        return;
    }

    // Static assets (CSS, JS, images) - cache first, network fallback
    if (url.pathname.match(/\.(css|js|png|jpg|jpeg|gif|svg|webp|woff|woff2)$/)) {
        event.respondWith(
            caches.match(event.request).then((cachedResponse) => {
                if (cachedResponse) {
                    return cachedResponse;
                }
                return fetch(event.request).then((response) => {
                    // Cache successful responses
                    if (response.status === 200) {
                        const responseToCache = response.clone();
                        caches.open(STATIC_CACHE).then((cache) => {
                            cache.put(event.request, responseToCache);
                        });
                    }
                    return response;
                });
            })
        );
        return;
    }

    // HTML pages - network first for fresh content
    if (event.request.mode === 'navigate' || (event.request.method === 'GET' && event.request.headers.get('accept').includes('text/html'))) {
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    // Cache successful HTML responses
                    if (response.status === 200) {
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME).then((cache) => {
                            cache.put(event.request, responseToCache);
                        });
                    }
                    return response;
                })
                .catch(() => {
                    // Return cached version or offline page
                    return caches.match(event.request).then((cachedResponse) => {
                        return cachedResponse || caches.match('/offline.html');
                    });
                })
        );
        return;
    }

    // Default: cache first for other requests
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }

            return fetch(event.request).then((response) => {
                // Only cache GET requests
                if (event.request.method !== 'GET') {
                    return response;
                }
                // Don't cache non-successful responses
                if (!response || response.status !== 200 || response.type !== 'basic') {
                    return response;
                }

                const responseToCache = response.clone();
                caches.open(RUNTIME_CACHE).then((cache) => {
                    cache.put(event.request, responseToCache);
                });

                return response;
            }).catch(() => {
                // Return offline page for navigation requests
                if (event.request.mode === 'navigate') {
                    return caches.match('/offline.html');
                }
            });
        })
    );
});
