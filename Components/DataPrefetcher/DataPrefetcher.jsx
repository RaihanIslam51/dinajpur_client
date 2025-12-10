'use client';
import { useEffect } from 'react';
import { prefetchAppData, preloadResources, registerServiceWorker } from '@/lib/cache';

export default function DataPrefetcher() {
    useEffect(() => {
        // Prefetch critical data on mount
        const initPrefetch = async () => {
            try {
                // Prefetch app data
                // await prefetchAppData();
                
                // Preload resources
                // preloadResources(); // Commented out to avoid preload warnings for unused resources
                
                // Register service worker for offline support
                registerServiceWorker();
                
                console.log('Data prefetch completed');
            } catch (error) {
                console.warn('Prefetch initialization failed:', error);
            }
        };

        // Run prefetch after a short delay to not block initial render
        const timeoutId = setTimeout(initPrefetch, 100);

        return () => clearTimeout(timeoutId);
    }, []);

    return null; // This component doesn't render anything
}
