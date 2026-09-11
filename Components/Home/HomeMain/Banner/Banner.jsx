'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { fetchWithCache, getCachedDataSync } from '@/lib/cache';

const Banner = () => {
    const router = useRouter();
    const [currentSlide, setCurrentSlide] = useState(0);
    const searchRef = useRef(null);

    let rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const bannerUrl = `${apiBaseUrl}/banners`;

    const [bannerData, setBannerData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [allSearchableData, setAllSearchableData] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    // Hydrate from cache & fetch fresh banners
    useEffect(() => {
        // Immediate sync cache hydration on client mount
        try {
            const cached = getCachedDataSync(bannerUrl);
            if (cached && cached.success && Array.isArray(cached.data)) {
                const active = cached.data.filter(b => b.status === 'active');
                if (active.length > 0) {
                    setBannerData(active);
                }
            }
        } catch (e) {}

        const fetchBanners = async () => {
            try {
                const data = await fetchWithCache(bannerUrl);
                if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
                    const activeBanners = data.data.filter(b => b.status === 'active');
                    if (activeBanners.length > 0) {
                        setBannerData(activeBanners);
                    }
                }
            } catch (error) {
                console.warn('Banner fetch notice:', error.message);
            }
        };

        fetchBanners();
    }, [bannerUrl]);

    // Pre-fetch searchable data across categories
    useEffect(() => {
        const loadSearchIndex = async () => {
            try {
                const endpoints = [
                    { url: '/categories', type: 'ক্যাটাগরি' },
                    { url: '/doctors', type: 'ডাক্তার' },
                    { url: '/hospitals', type: 'হাসপাতাল' },
                    { url: '/bus-services', type: 'বাস সার্ভিস' },
                    { url: '/train-services', type: 'ট্রেন সার্ভিস' },
                    { url: '/market-rates', type: 'বাজার দর' },
                    { url: '/tourist-places', type: 'পর্যটন স্থান' },
                    { url: '/house-rentals', type: 'বাড়ি ভাড়া' },
                    { url: '/fire-services', type: 'ফায়ার সার্ভিস' },
                    { url: '/jobs', type: 'চাকরি' },
                    { url: '/products', type: 'পণ্য' },
                    { url: '/police-stations', type: 'থানা' },
                    { url: '/courier-services', type: 'কুরিয়ার সার্ভিস' },
                    { url: '/electricity-offices', type: 'বিদ্যুৎ অফিস' },
                    { url: '/teachers', type: 'শিক্ষক' },
                    { url: '/properties', type: 'সম্পত্তি' },
                ];

                const results = await Promise.all(
                    endpoints.map(async (ep) => {
                        try {
                            const fullUrl = `${apiBaseUrl}${ep.url.startsWith('/') ? ep.url : '/' + ep.url}`;
                            const res = await fetchWithCache(fullUrl);
                            if (res && res.success && Array.isArray(res.data)) {
                                return res.data.map(item => ({
                                    _id: item._id,
                                    name: item.name || item.hospitalName || item.stationName || item.productName || item.jobTitle || item.busServiceName || item.trainName || item.title || item.officeName || item.companyName || item.entrepreneurName || '',
                                    subText: item.specialization || item.hospitalType || item.designation || item.houseType || item.category || item.address || item.location || '',
                                    type: ep.type,
                                    raw: item
                                }));
                            }
                            return [];
                        } catch (e) {
                            return [];
                        }
                    })
                );

                setAllSearchableData(results.flat().filter(item => item.name));
            } catch (err) {
                console.warn('Search index load error:', err);
            }
        };

        loadSearchIndex();
    }, [apiBaseUrl]);

    // Handle outside click to close dropdown
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Automatic banner slide timer
    useEffect(() => {
        if (bannerData.length === 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % bannerData.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [bannerData.length]);

    // Instant live search handler
    const handleSearchInput = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (!query.trim()) {
            setSearchResults([]);
            setShowDropdown(false);
            return;
        }

        setIsSearching(true);
        const q = query.toLowerCase().trim();

        const filtered = allSearchableData.filter(item => {
            return (
                item.name.toLowerCase().includes(q) ||
                item.subText.toLowerCase().includes(q) ||
                item.type.toLowerCase().includes(q)
            );
        }).slice(0, 8); // Limit to top 8 matching results

        setSearchResults(filtered);
        setShowDropdown(true);
        setIsSearching(false);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setShowDropdown(false);
        if (searchQuery.trim()) {
            router.push(`/dashboard/entries?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            router.push('/dashboard/entries');
        }
    };

    const handleResultClick = (item) => {
        setShowDropdown(false);
        if (item.type === 'ক্যাটাগরি') {
            const slug = item.name.toLowerCase().trim().replace(/\s+/g, '-');
            router.push(`/category/${slug}`);
        } else {
            router.push(`/dashboard/entries?search=${encodeURIComponent(item.name)}`);
        }
    };

    const currentBanner = bannerData[currentSlide] || null;

    return (
        <div className="relative w-full m-0 rounded-none md:rounded-3xl bg-[#111111] border-0 md:border border-[#E5E7EB] shadow-none md:shadow-lg overflow-hidden min-h-[260px] sm:min-h-[340px] md:min-h-[500px] flex flex-col justify-between px-3 py-5 sm:p-8 md:p-14 lg:p-16">
            {/* Background Image Carousel Layer */}
            {bannerData.length > 0 ? (
                bannerData.map((banner, index) => (
                    <div
                        key={banner._id || index}
                        className={`absolute inset-0 transition-opacity duration-1000 ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                    >
                        {banner.imageUrl && (
                            <img
                                src={banner.imageUrl}
                                alt={banner.title || 'Banner Image'}
                                className="w-full h-full object-cover object-center"
                                onError={(e) => {
                                    e.target.style.opacity = '0';
                                }}
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
                    </div>
                ))
            ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-slate-900 to-black transition-opacity duration-1000 opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
                </div>
            )}

            {/* Foreground Content */}
            <div className="relative z-10 max-w-3xl space-y-3 sm:space-y-4 md:space-y-6">
                {/* Top Badge */}
                <div className="inline-flex items-center space-x-2 bg-black/40 backdrop-blur-md border border-[#0E7C7B] text-white px-3 py-0.5 sm:px-4 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-xs">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#0E7C7B]"></span>
                    <span>দিনাজপুর স্মার্ট সিটি</span>
                </div>

                {/* Main Title */}
                <h1 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
                    {currentBanner?.title || 'নতুনভাবে দেখুন প্রিয় দিনাজপুর'}
                </h1>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-lg text-gray-200 max-w-2xl leading-relaxed font-medium drop-shadow-xs">
                    {currentBanner?.subtitle || 'প্রিয় শহরের প্রতিটি মুহূর্তকে আরও স্মার্টভাবে উপভোগ করার আধুনিক ডিজিটাল গেটওয়ে'}
                </p>

                {/* Live Autocomplete Search Bar Form */}
                <div ref={searchRef} className="relative max-w-xl">
                    <form onSubmit={handleSearchSubmit} className="bg-white rounded-xl sm:rounded-2xl p-1 sm:p-2 flex items-center gap-1.5 sm:gap-2 border border-[#E5E7EB] shadow-xl mt-2 sm:mt-4 focus-within:border-[#0E7C7B] transition-colors">
                        <div className="pl-2 sm:pl-3 text-[#0E7C7B]">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={handleSearchInput}
                            onFocus={() => searchQuery.trim() && setShowDropdown(true)}
                            placeholder="সেবা খুঁজুন — হাসপাতাল, বাস, বাজার দর..."
                            className="w-full text-[#111111] placeholder-[#6B7280] bg-transparent px-1 sm:px-2 py-1 sm:py-2 text-xs sm:text-base focus:outline-none font-medium"
                        />
                        <button
                            type="submit"
                            className="px-3.5 py-1.5 sm:px-6 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#0E7C7B] hover:opacity-90 text-white font-bold text-xs sm:text-sm shrink-0 transition-all shadow-xs"
                        >
                            খুঁজুন
                        </button>
                    </form>

                    {/* Instant Search Results Dropdown */}
                    {showDropdown && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden z-50 text-[#111111]">
                            <div className="p-3 bg-gray-50 border-b border-[#E5E7EB] flex items-center justify-between">
                                <span className="text-xs font-bold text-[#111111]">
                                    খোঁজা হচ্ছে: "{searchQuery}"
                                </span>
                                <span className="text-xs font-semibold text-[#0E7C7B]">
                                    {searchResults.length} টি ফলাফল পাওয়া গেছে
                                </span>
                            </div>

                            {searchResults.length > 0 ? (
                                <div className="max-h-80 overflow-y-auto divide-y divide-[#E5E7EB]">
                                    {searchResults.map((item, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => handleResultClick(item)}
                                            className="p-3.5 hover:bg-teal-50/50 cursor-pointer flex items-center justify-between transition-colors group"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 rounded-lg bg-teal-50 border border-[#0E7C7B]/20 text-[#0E7C7B] flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                                                    {item.type.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors">
                                                        {item.name}
                                                    </p>
                                                    {item.subText && (
                                                        <p className="text-xs text-gray-500 truncate max-w-xs">
                                                            {item.subText}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-[#111111] group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors shrink-0">
                                                {item.type}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-6 text-center text-gray-500">
                                    <p className="text-sm font-medium">কোন সরাসরি এন্ট্রি পাওয়া যায়নি</p>
                                    <button
                                        onClick={handleSearchSubmit}
                                        className="mt-2 text-xs font-bold text-[#0E7C7B] hover:underline"
                                    >
                                        সকল ডাটাতে বিস্তৃত সার্চ করুন →
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Secondary Action Button */}
                <div className="pt-0.5 sm:pt-2">
                    <Link
                        href="/dashboard/entries"
                        className="inline-flex items-center space-x-2 px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-xl border border-white/40 hover:border-[#0E7C7B] bg-black/30 backdrop-blur-xs text-white hover:bg-[#0E7C7B] font-semibold text-xs sm:text-sm transition-all shadow-xs"
                    >
                        <span>সেবাসমূহ দেখুন</span>
                        <span>→</span>
                    </Link>
                </div>
            </div>

            {/* Carousel Dots */}
            <div className="relative z-10 flex items-center justify-center space-x-2 pt-4 sm:pt-6 md:pt-8">
                {(bannerData.length > 0 ? bannerData : [1, 2, 3]).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                            idx === (bannerData.length > 0 ? currentSlide : 1)
                                ? 'w-6 sm:w-8 bg-[#0E7C7B]'
                                : 'w-2 sm:w-2.5 bg-white/40 hover:bg-white/80'
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Banner;
