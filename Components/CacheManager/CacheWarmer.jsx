'use client';
import { useEffect } from 'react';
import { dataCache } from '@/lib/cache';

/**
 * CacheWarmer - Aggressively loads and caches all data on app initialization
 * This ensures instant page loads with no loading states
 */
export default function CacheWarmer() {
    useEffect(() => {
        const warmCache = async () => {
            const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
            
            console.log('🔥 Starting aggressive cache warming...');
            
            // All endpoints to cache
            const endpoints = [
                // Core
                { url: `${baseURL}/api/categories`, priority: 1 },
                { url: `${baseURL}/api/banners`, priority: 1 },
                { url: `${baseURL}/api/featured`, priority: 1 },
                { url: `${baseURL}/api/categories/entries/all?status=active`, priority: 1 },
                
                // Services
                { url: `${baseURL}/api/hospitals`, priority: 2 },
                { url: `${baseURL}/api/hotels`, priority: 2 },
                { url: `${baseURL}/api/restaurants`, priority: 2 },
                { url: `${baseURL}/api/bus-services`, priority: 2 },
                { url: `${baseURL}/api/train-services`, priority: 2 },
                { url: `${baseURL}/api/blood-services`, priority: 2 },
                { url: `${baseURL}/api/courier-services`, priority: 3 },
                { url: `${baseURL}/api/fire-services`, priority: 3 },
                { url: `${baseURL}/api/police-stations`, priority: 3 },
                { url: `${baseURL}/api/diagnostic-centers`, priority: 3 },
                { url: `${baseURL}/api/teachers`, priority: 3 },
                { url: `${baseURL}/api/jobs`, priority: 3 },
                { url: `${baseURL}/api/properties`, priority: 3 },
                { url: `${baseURL}/api/house-rentals`, priority: 3 },
                { url: `${baseURL}/api/market-rates`, priority: 3 },
                { url: `${baseURL}/api/tourist-places`, priority: 3 },
                { url: `${baseURL}/api/entrepreneurs`, priority: 3 },
                { url: `${baseURL}/api/municipal-services`, priority: 3 },
                { url: `${baseURL}/api/electricity-offices`, priority: 3 },
                { url: `${baseURL}/api/products`, priority: 3 },
            ];
            
            // Fetch by priority - highest priority first
            const priorityGroups = {
                1: endpoints.filter(e => e.priority === 1),
                2: endpoints.filter(e => e.priority === 2),
                3: endpoints.filter(e => e.priority === 3),
            };
            
            let totalCached = 0;
            
            // Load priority 1 first (critical data)
            console.log('🎯 Loading critical data (priority 1)...');
            await Promise.allSettled(
                priorityGroups[1].map(async ({ url }) => {
                    try {
                        const cacheKey = `api_${url}`;
                        
                        // Check if already cached
                        if (dataCache.has(cacheKey)) {
                            console.log(`✓ Already cached: ${url.split('/').pop()}`);
                            return;
                        }
                        
                        const response = await fetch(url, { 
                            cache: 'default',
                            signal: AbortSignal.timeout(30000)
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            dataCache.set(cacheKey, data, Infinity);
                            totalCached++;
                            console.log(`✅ Cached: ${url.split('/').pop()} (${data.data?.length || 0} items)`);
                        }
                    } catch {
                        console.warn(`⚠️ Failed to cache: ${url.split('/').pop()}`);
                    }
                })
            );
            
            // Load priority 2 (important services)
            console.log('📦 Loading important services (priority 2)...');
            await Promise.allSettled(
                priorityGroups[2].map(async ({ url }) => {
                    try {
                        const cacheKey = `api_${url}`;
                        
                        if (dataCache.has(cacheKey)) {
                            return;
                        }
                        
                        const response = await fetch(url, { 
                            cache: 'default',
                            signal: AbortSignal.timeout(20000)
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            dataCache.set(cacheKey, data, Infinity);
                            totalCached++;
                            console.log(`✅ Cached: ${url.split('/').pop()}`);
                        }
                    } catch {
                        // Silent fail for priority 2
                    }
                })
            );
            
            // Load priority 3 in background (other services)
            setTimeout(async () => {
                console.log('🌐 Loading remaining services (priority 3)...');
                await Promise.allSettled(
                    priorityGroups[3].map(async ({ url }) => {
                        try {
                            const cacheKey = `api_${url}`;
                            
                            if (dataCache.has(cacheKey)) {
                                return;
                            }
                            
                            const response = await fetch(url, { 
                                cache: 'default',
                                signal: AbortSignal.timeout(15000)
                            });
                            
                            if (response.ok) {
                                const data = await response.json();
                                dataCache.set(cacheKey, data, Infinity);
                                totalCached++;
                            }
                        } catch {
                            // Silent fail for priority 3
                        }
                    })
                );
                
                console.log(`🎉 Cache warming complete! Total endpoints cached: ${totalCached}`);
                
                // Log cache statistics
                if (typeof window !== 'undefined') {
                    const cacheKeys = Object.keys(localStorage).filter(k => k.startsWith('cache_'));
                    let totalSize = 0;
                    cacheKeys.forEach(key => {
                        const value = localStorage.getItem(key);
                        if (value) totalSize += value.length;
                    });
                    console.log(`💾 Cache stats: ${cacheKeys.length} items, ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
                }
            }, 1000); // Start priority 3 after 1 second
        };
        
        // Start immediately
        warmCache();
    }, []);
    
    return null;
}
