'use client';
import { useEffect } from 'react';
import { prefetchAppData, registerServiceWorker, preloadResources } from '@/lib/cache';

export default function DataPrefetcher() {
    useEffect(() => {
        // Prefetch critical data on mount
        const initPrefetch = async () => {
            try {
                console.log('🎯 Initializing app data prefetch and cache...');
                
                // Preload critical resources (images, fonts)
                preloadResources();
                
                // Prefetch and cache app data (categories, banners, featured)
                const results = await prefetchAppData();
                
                // Register service worker for offline support
                registerServiceWorker();
                
                console.log('✅ Data prefetch, caching, and service worker registration completed');
                console.log('📊 Prefetch results:', results);
            } catch (error) {
                console.warn('⚠️ Prefetch initialization failed:', error);
            }
        };

        // Run prefetch after a short delay to not block initial render
        const timeoutId = setTimeout(initPrefetch, 100);

        return () => clearTimeout(timeoutId);
    }, []);

    return null; // This component doesn't render anything
}
