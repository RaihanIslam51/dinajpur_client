'use client';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchWithCache, getCachedDataSync } from '@/lib/cache';

const Featured = () => {
    let rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const featuredUrl = `${apiBaseUrl}/featured`;

    const getInitialFeatured = () => {
        try {
            const cached = getCachedDataSync(featuredUrl);
            if (cached?.success && Array.isArray(cached.data)) {
                return cached.data
                    .filter(i => i.status === 'active')
                    .map(item => ({
                        id: item._id,
                        image: item.imageUrl,
                        title: item.title,
                        subtitle: item.subtitle || '',
                        description: item.description || item.subtitle || item.title,
                        date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                            year: 'numeric', month: 'long', day: 'numeric',
                        }),
                        category: item.subtitle || 'ফিচার',
                        link: item.link || '#',
                    }));
            }
        } catch (e) {}
        return [];
    };

    const [selectedNews, setSelectedNews] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [featuredNews, setFeaturedNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Slider state
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const timerRef = useRef(null);

    /* ── Hydrate & Fetch ── */
    useEffect(() => {
        // Immediate sync cache hydration on client mount
        try {
            const cached = getCachedDataSync(featuredUrl);
            if (cached?.success && Array.isArray(cached.data)) {
                const items = cached.data
                    .filter(i => i.status === 'active')
                    .map(item => ({
                        id: item._id,
                        image: item.imageUrl,
                        title: item.title,
                        subtitle: item.subtitle || '',
                        description: item.description || item.subtitle || item.title,
                        date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                            year: 'numeric', month: 'long', day: 'numeric',
                        }),
                        category: item.subtitle || 'ফিচার',
                        link: item.link || '#',
                    }));
                if (items.length > 0) {
                    setFeaturedNews(items);
                    setLoading(false);
                }
            }
        } catch (e) {}

        const fetchFeatured = async () => {
            try {
                setError(null);
                const data = await fetchWithCache(featuredUrl);
                if (data?.success && Array.isArray(data?.data)) {
                    const items = data.data
                        .filter(i => i.status === 'active')
                        .map(item => ({
                            id: item._id,
                            image: item.imageUrl,
                            title: item.title,
                            subtitle: item.subtitle || '',
                            description: item.description || item.subtitle || item.title,
                            date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                                year: 'numeric', month: 'long', day: 'numeric',
                            }),
                            category: item.subtitle || 'ফিচার',
                            link: item.link || '#',
                        }));
                    setFeaturedNews(items);
                }
            } catch (err) {
                if (featuredNews.length === 0) {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, [featuredUrl]);

    /* ── Slide logic ── */
    const slideTo = useCallback((index) => {
        if (isAnimating || featuredNews.length === 0) return;
        setIsAnimating(true);
        setCurrentIndex(index);
        setTimeout(() => setIsAnimating(false), 600);
    }, [isAnimating, featuredNews.length]);

    const slideNext = useCallback(() => {
        slideTo((currentIndex + 1) % featuredNews.length);
    }, [currentIndex, featuredNews.length, slideTo]);

    const slidePrev = useCallback(() => {
        slideTo((currentIndex - 1 + featuredNews.length) % featuredNews.length);
    }, [currentIndex, featuredNews.length, slideTo]);

    // Auto-play
    useEffect(() => {
        if (featuredNews.length <= 1 || isPaused || isModalOpen) return;
        timerRef.current = setInterval(slideNext, 3500);
        return () => clearInterval(timerRef.current);
    }, [featuredNews.length, isPaused, isModalOpen, slideNext]);

    /* ── Modal helpers ── */
    const openModal = (news) => { setSelectedNews(news); setIsModalOpen(true); };
    const closeModal = () => { setIsModalOpen(false); setSelectedNews(null); };

    useEffect(() => {
        document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isModalOpen]);

    useEffect(() => {
        const fn = (e) => { if (e.key === 'Escape') closeModal(); };
        if (isModalOpen) window.addEventListener('keydown', fn);
        return () => window.removeEventListener('keydown', fn);
    }, [isModalOpen]);

    /* ── Visible cards: show 4 at a time by duplicating ── */
    // We show cards in a fixed 4-column window that slides
    const total = featuredNews.length;

    /* ── Loading skeleton ── */
    if (loading) return (
        <section className="w-full bg-white">
            <div className="flex gap-0">
                {[0, 1, 2, 3].map(i => (
                    <div key={i} className="flex-1 h-52 bg-gray-100 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
            </div>
        </section>
    );

    if (error) return (
        <div className="flex flex-col items-center justify-center py-14 text-center">
            <p className="font-semibold text-[#111111] mb-1">তথ্য লোড করতে সমস্যা হয়েছে</p>
            <p className="text-[#6B7280] text-sm">দয়া করে পরে আবার চেষ্টা করুন</p>
        </div>
    );

    if (featuredNews.length === 0) return (
        <div className="flex flex-col items-center justify-center py-14 text-center">
            <p className="font-semibold text-[#111111] mb-1">কোন ফিচার পাওয়া যায়নি</p>
            <p className="text-[#6B7280] text-sm">শীঘ্রই নতুন ফিচার যুক্ত করা হবে</p>
        </div>
    );

    // Build infinite-loop visible window: always show 4 cards (or fewer if total < 4)
    const visibleCount = Math.min(4, total);
    const getCard = (offset) => featuredNews[(currentIndex + offset) % total];

    return (
        <section className="w-full bg-white overflow-hidden relative">

            {/* ── Slider track ── */}
            <div
                className="relative w-full"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                {/* Cards wrapper */}
                <div className="flex w-full">
                    {Array.from({ length: visibleCount }).map((_, slot) => {
                        const news = getCard(slot);
                        return (
                            <div
                                key={`${currentIndex}-${slot}`}
                                className="feat-card-slot"
                                style={{
                                    flex: `0 0 ${100 / visibleCount}%`,
                                    maxWidth: `${100 / visibleCount}%`,
                                    animation: 'featSlideIn 0.55s cubic-bezier(0.22,1,0.36,1) both',
                                    animationDelay: `${slot * 60}ms`,
                                }}
                            >
                                <button
                                    onClick={() => openModal(news)}
                                    className="feat-card group relative w-full h-52 md:h-60 lg:h-64 overflow-hidden border-none p-0 bg-transparent cursor-pointer text-left block"
                                    aria-label={`বিস্তারিত দেখুন: ${news.title}`}
                                >
                                    {/* Image */}
                                    <img
                                        src={news.image || '/logo1.png'}
                                        alt={news.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        loading={slot === 0 ? 'eager' : 'lazy'}
                                        onError={(e) => { e.target.src = '/logo1.png'; }}
                                    />

                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-opacity duration-400 group-hover:opacity-95" />

                                    {/* Teal top slide-in bar */}
                                    <div className="absolute top-0 left-0 h-[3px] bg-[#0E7C7B] w-0 group-hover:w-full transition-all duration-500 ease-out" />

                                    {/* Vertical divider (right side) */}
                                    <div className="absolute top-[10%] right-0 w-px h-[80%] bg-white/15" />

                                    {/* Content */}
                                    <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
                                        {/* Category */}
                                        <span className="inline-flex self-start items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white mb-2.5">
                                            {news.category}
                                        </span>

                                        {/* Title */}
                                        <h3 className="text-white font-bold text-sm md:text-[15px] leading-snug line-clamp-2 mb-3 drop-shadow-sm">
                                            {news.title}
                                        </h3>

                                        {/* Bottom row */}
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-white/60 text-[11px] truncate">{news.date}</span>
                                            <span className="feat-read-pill flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold text-white bg-white/15 border border-white/25 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#0E7C7B] group-hover:border-[#0E7C7B]">
                                                বিস্তারিত
                                                <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* ── Nav arrows ── */}
                {total > visibleCount && (
                    <>
                        <button
                            onClick={slidePrev}
                            aria-label="আগের স্লাইড"
                            className="feat-nav-btn absolute left-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={slideNext}
                            aria-label="পরের স্লাইড"
                            className="feat-nav-btn absolute right-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-[#0E7C7B] hover:border-[#0E7C7B] transition-all duration-300 opacity-0 group-hover:opacity-100"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </>
                )}
            </div>

            {/* ── Dot indicators ── */}
            {total > 1 && (
                <div className="flex items-center justify-center gap-1.5 py-2.5">
                    {featuredNews.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => slideTo(i)}
                            aria-label={`স্লাইড ${i + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-400 ${
                                i === currentIndex
                                    ? 'w-6 bg-[#0E7C7B]'
                                    : 'w-1.5 bg-[#E5E7EB] hover:bg-[#6B7280]'
                            }`}
                        />
                    ))}
                </div>
            )}

            {/* ── Progress bar ── */}
            {!isPaused && !isModalOpen && total > 1 && (
                <div className="h-px w-full bg-[#E5E7EB] overflow-hidden">
                    <div
                        key={currentIndex}
                        className="h-full bg-[#0E7C7B]"
                        style={{ animation: 'featProgress 3.5s linear forwards' }}
                    />
                </div>
            )}

            {/* ── Modal ── */}
            {isModalOpen && selectedNews && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/75 backdrop-blur-[6px]"
                    style={{ animation: 'featFadeIn 0.2s ease' }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative bg-white rounded-2xl w-full max-w-[540px] max-h-[92vh] overflow-y-auto shadow-2xl"
                        style={{ animation: 'featModalUp 0.32s cubic-bezier(0.34,1.2,0.64,1)' }}
                    >
                        {/* Teal top bar */}
                        <div className="h-1 w-full bg-[#0E7C7B] rounded-t-2xl" />

                        {/* Close */}
                        <button
                            onClick={closeModal}
                            aria-label="বন্ধ করুন"
                            className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-[#E5E7EB] bg-white text-[#111111] hover:bg-[#0E7C7B] hover:text-white hover:border-[#0E7C7B] transition-all duration-200 cursor-pointer"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Image */}
                        <div className="relative h-52 md:h-60 bg-gray-100 overflow-hidden">
                            <Image
                                src={selectedNews.image || '/logo1.png'}
                                alt={selectedNews.title}
                                fill
                                className="object-cover"
                                unoptimized
                                onError={(e) => { e.target.src = '/logo1.png'; }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                            <div className="absolute bottom-3 left-4">
                                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#0E7C7B] text-white">
                                    {selectedNews.category}
                                </span>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            {/* Date */}
                            <div className="flex items-center gap-1.5 mb-3">
                                <svg className="w-3.5 h-3.5 text-[#0E7C7B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-[#6B7280] text-[13px]">{selectedNews.date}</span>
                            </div>

                            {/* Title */}
                            <h2 className="text-[#111111] font-bold text-lg md:text-xl leading-snug mb-4">
                                {selectedNews.title}
                            </h2>

                            {/* Divider */}
                            <div className="h-px bg-[#E5E7EB] mb-4" />

                            {/* Description */}
                            <p className="text-[#374151] text-[15px] leading-relaxed mb-7">
                                {selectedNews.description}
                            </p>

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-2.5">
                                <button
                                    onClick={closeModal}
                                    className="px-5 py-2.5 rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] text-sm font-medium hover:border-[#111111] hover:text-[#111111] transition-all duration-200 cursor-pointer"
                                >
                                    বন্ধ করুন
                                </button>
                                <Link
                                    href={selectedNews.link}
                                    onClick={closeModal}
                                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0E7C7B] text-white text-sm font-semibold hover:bg-[#0a6665] transition-colors duration-200 no-underline"
                                >
                                    সম্পূর্ণ পড়ুন
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hover-reveal nav arrows need a group wrapper override */}
            <style>{`
                .feat-card-slot:hover .feat-nav-btn,
                .feat-card-slot:hover ~ .feat-nav-btn {
                    opacity: 1;
                }
                /* Nav arrows reveal on section hover */
                section:hover .feat-nav-btn {
                    opacity: 1 !important;
                }

                @keyframes featSlideIn {
                    from {
                        opacity: 0;
                        transform: translateX(32px);
                        filter: blur(2px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                        filter: blur(0px);
                    }
                }

                @keyframes featProgress {
                    from { width: 0%; }
                    to   { width: 100%; }
                }

                @keyframes featFadeIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }

                @keyframes featModalUp {
                    from { opacity: 0; transform: translateY(28px) scale(0.96); }
                    to   { opacity: 1; transform: translateY(0)     scale(1);   }
                }

                /* Responsive card height */
                @media (max-width: 640px) {
                    .feat-card-slot {
                        flex: 0 0 50% !important;
                        max-width: 50% !important;
                    }
                    .feat-card {
                        height: 11rem !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Featured;