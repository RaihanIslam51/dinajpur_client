'use client';
import { useEffect } from 'react';
import { prefetchAppData, registerServiceWorker } from '@/lib/cache';

export default function DataPrefetcher() {
    useEffect(() => {
        // Prefetch critical data on mount
        const initPrefetch = async () => {
            try {
                // Prefetch app data (categories and banners)
                await prefetchAppData();
                
                // Register service worker for offline support
                registerServiceWorker();
                
                console.log('✅ Data prefetch and service worker registration completed');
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
