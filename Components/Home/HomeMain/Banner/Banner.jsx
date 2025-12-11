'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [bannerData, setBannerData] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch banners from database
    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';
                const url = `${apiBaseUrl}/api/banners`;
                console.log('Fetching banners from:', url);
                console.log('API Base URL:', apiBaseUrl);
                
                const response = await fetch(url, {
                    method: 'GET',
                    cache: 'no-store',
                    headers: {
                        'Cache-Control': 'no-cache',
                        'Content-Type': 'application/json'
                    }
                });
                
                console.log('Banner response status:', response.status);
                
                if (response.ok) {
                    const data = await response.json();
                    console.log('Banner data:', data);
                    if (data.success && data.data.length > 0) {
                        // Filter only active banners
                        const activeBanners = data.data.filter(banner => banner.status === 'active');
                        setBannerData(activeBanners);
                    }
                } else {
                    console.error('Banner response not OK:', response.status, response.statusText);
                    const errorText = await response.text();
                    console.error('Banner error response:', errorText);
                }
            } catch (error) {
                console.error('Banner fetch error details:', {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                });
                setBannerData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchBanners();
    }, []);

    useEffect(() => {
        if (bannerData.length === 0) return;
        
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % bannerData.length);
        }, 5000);

        return () => clearInterval(timer);
    }, [bannerData.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % bannerData.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + bannerData.length) % bannerData.length);
    };

    // Show loading state
    if (loading) {
        return (
            <div className="relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0F3A47] mx-auto mb-4"></div>
                    <p className="text-gray-600">লোড হচ্ছে...</p>
                </div>
            </div>
        );
    }

    // Show message if no banners
    if (bannerData.length === 0) {
        return (
            <div className="relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl bg-linear-to-r from-[#0F3A47] to-[#1a5a6b] flex items-center justify-center">
                <div className="text-center text-white">
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">কোন ব্যানার পাওয়া যায়নি</h2>
                    <p className="text-gray-200">শীঘ্রই নতুন ব্যানার যোগ করা হবে</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl">
            {/* Banner Slides */}
            {bannerData.map((banner, index) => (
                <div
                    key={banner._id}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    {/* Background Image */}
                    <div className="relative w-full h-full">
                        <Image
                            src={banner.imageUrl}
                            alt={banner.title}
                            fill
                            priority={index === 0}
                            className="object-cover object-center"
                            sizes="100vw"
                            quality={90}
                        />
                        {/* Overlay - Responsive gradient */}
                        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/30 sm:from-black/70 sm:via-black/50 sm:to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                            <div className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl">
                                {/* Title with gradient and shadow */}
                                <h1 className="text-2xl text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-2 sm:mb-3 md:mb-4 animate-fade-in leading-tight">
                                    <span>
                                        {banner.title}
                                    </span>
                                </h1>
                                
                                {/* Subtitle with glow effect */}
                                {banner.subtitle && (
                                    <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-2 sm:mb-3 md:mb-4">
                                        <span className="text-white animate-fade-in-delay-1">
                                            {banner.subtitle}
                                        </span>
                                    </h2>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows - Hidden on mobile, visible on tablet+ */}
            {/* <button
                onClick={prevSlide}
                className="hidden sm:flex absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14  hover:bg-white/40 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 z-10 group"
                aria-label="Previous slide"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>
            <button
                onClick={nextSlide}
                className="hidden sm:flex absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14  hover:bg-white/40 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 z-10 group"
                aria-label="Next slide"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button> */}

            {/* Dots Indicator - Responsive positioning and sizing */}
            <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 sm:space-x-3 z-10">
                {bannerData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                                ? 'w-8 sm:w-12 bg-[#0F3A47] shadow-lg shadow-emerald-500/50'
                                : 'w-2 sm:w-3 bg-white/50 hover:bg-white/80'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    ></button>
                ))}
            </div>

            {/* Custom Animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-in {
                    animation: fadeIn 0.8s ease-out;
                }

                .animate-fade-in-delay-1 {
                    animation: fadeIn 0.8s ease-out 0.2s both;
                }

                .animate-fade-in-delay-2 {
                    animation: fadeIn 0.8s ease-out 0.4s both;
                }

                .animate-fade-in-delay-3 {
                    animation: fadeIn 0.8s ease-out 0.6s both;
                }
            `}</style>
        </div>
    );
};

export default Banner;
