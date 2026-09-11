'use client';
import { useEffect } from 'react';
import { prefetchAppData, registerServiceWorker, preloadResources } from '@/lib/cache';

export default function DataPrefetcher() {
    useEffect(() => {
        // Prefetch critical data on mount immediately
        const initPrefetch = async () => {
            try {
                console.log('🎯 Initializing comprehensive app data prefetch and cache...');
                
                // Preload critical resources (images, fonts) - synchronous
                preloadResources();
                
                // Prefetch and cache ALL app data (categories, banners, featured, all entries, etc.)
                const results = await prefetchAppData();
                
                // Register service worker for offline support
                registerServiceWorker();
                
                console.log('✅ Comprehensive data prefetch, caching, and service worker registration completed');
                console.log('📊 Prefetch results:', results);
            } catch (error) {
                console.warn('⚠️ Prefetch initialization failed:', error);
            }
        };

        // Run prefetch immediately without delay
        initPrefetch();
    }, []);

    return null; // This component doesn't render anything
}
