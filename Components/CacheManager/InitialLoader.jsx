'use client';
import { useState, useEffect } from 'react';

/**
 * InitialLoader - Shows a loading screen only on first visit
 * After data is cached, this won't show again
 */
export default function InitialLoader() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Check if cache already exists
        const checkAndInitialize = () => {
            const cacheKeys = typeof window !== 'undefined' 
                ? Object.keys(localStorage).filter(k => k.startsWith('cache_'))
                : [];
            
            if (cacheKeys.length > 5) {
                // Cache exists, hide loader immediately
                setIsLoading(false);
                return true;
            }
            return false;
        };
        
        // Check immediately
        if (checkAndInitialize()) {
            return;
        }

        // Show loading for first-time visitors
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 90) {
                    clearInterval(progressInterval);
                    return prev;
                }
                return prev + Math.random() * 15;
            });
        }, 200);

        // Wait for cache to be populated
        const checkCache = setInterval(() => {
            const currentCacheKeys = Object.keys(localStorage).filter(k => k.startsWith('cache_'));
            
            if (currentCacheKeys.length >= 5) {
                setProgress(100);
                setTimeout(() => {
                    setIsLoading(false);
                }, 300);
                clearInterval(checkCache);
            }
        }, 500);

        // Failsafe - hide after 3 seconds regardless
        const timeout = setTimeout(() => {
            setProgress(100);
            setTimeout(() => {
                setIsLoading(false);
            }, 300);
            clearInterval(checkCache);
            clearInterval(progressInterval);
        }, 3000);

        return () => {
            clearInterval(checkCache);
            clearInterval(progressInterval);
            clearTimeout(timeout);
        };
    }, []);

    if (!isLoading) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center">
            <div className="text-center">
                {/* Logo or Brand */}
                <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#0F3A47] mb-2">
                        দিনাজপুর
                    </h1>
                    <p className="text-gray-600">আপনার স্থানীয় সেবা কেন্দ্র</p>
                </div>

                {/* Progress Bar */}
                <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                
                <p className="mt-4 text-sm text-gray-500">
                    ডেটা লোড হচ্ছে... {Math.round(progress)}%
                </p>
            </div>
        </div>
    );
}
