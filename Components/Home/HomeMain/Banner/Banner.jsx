'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const bannerData = [
        {
            id: 1,
            image: 'https://i.ibb.co.com/S4zQS9ns/Banner.jpg',
            title: 'আপনার শহর, আপনার সঙ্গী',
            subtitle: 'সৈয়দপুরের প্রাণচাঞ্চল্য, সুবিধা আর সেবা—সবকিছু এখন এক প্ল্যাটফর্মে।',
            description: 'সৈয়দপুরে মানুষের জন্য তৈরি এক আধুনিক ডিজিটাল প্ল্যাটফর্ম। স্থানীয় খবর থেকে শুরু করে প্রয়োজনীয় সেবা, যাতায়াত তথ্য, ব্যবসা, চাকরি ও কমিউনিটির সব আপডেট—এক নজরে, এক জায়গায়',
        
        },
        {
            id: 2,
            image: 'https://i.ibb.co.com/Kjt9fBcp/Banner1.jpg',
            title: 'নতুনভাবে দেখুন প্রিয় সৈয়দপুর',
            subtitle: 'প্রিয় শহরের প্রতিটি মুহূর্তকে আরও স্মার্টভাবে উপভোগ করার আধুনিক ডিজিটাল গেটওয়ে',
            description: 'স্মার্ট সৈয়দপুরের স্বপ্নকে আরও এক ধাপ এগিয়ে নিতে আমরা এনেছি মিড নাইট সৈয়দপুর। শহরের সেবা, তথ্য, সুযোগ ও মানুষের সংযোগ—সবকিছু এখন আপনার হাতের মুঠোয়, সুন্দর বাংলা ভাষায়',
          
        },
         {
            id: 3,
            image: 'https://i.ibb.co.com/Kjt9fBcp/Banner1.jpg',
            title: 'স্মার্ট সৈয়দপুর — সবার জন্য, সহজে',
            subtitle: 'যেখানে আপনার শহর, সেখানেই আপনার প্রয়োজন—সবকিছুই সাজানো এক জায়গায়',
            description: 'আপনার শহরের প্রতিটি প্রয়োজন, সহজ ব্যবহারযোগ্য এক প্ল্যাটফর্মে সুন্দরভাবে সাজানো। প্রযুক্তির ছোঁয়ায় শহরের সবার জীবনকে করতে চায় আরও স্বচ্ছ, দ্রুত ও সুবিধাজনক',
          
        },
    ];

    useEffect(() => {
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

    return (
        <div className="relative w-full h-[210px] sm:h-[300px] md:h-[350px] lg:h-[450px] xl:h-[550px] overflow-hidden rounded-md sm:rounded-lg md:rounded-xl shadow-2xl">
            {/* Banner Slides */}
            {bannerData.map((banner, index) => (
                <div
                    key={banner.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                        index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    {/* Background Image */}
                    <div className="relative w-full h-full">
                        <Image
                            src={banner.image}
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
                                    <span className="">
                                        {banner.title}
                                    </span>
                                </h1>
                                
                                {/* Subtitle with glow effect */}
                                <h2 className="text-base md:hidden sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-2 sm:mb-3 md:mb-4  ">
                                    <span className="text-white ">
                                        {banner.subtitle}
                                    </span>
                                </h2>
                                
                                {/* Description with better readability */}
                                <p className="text-xs hidden sm:text-sm md:text-base lg:text-lg text-gray-100 mb-4 sm:mb-6 md:mb-8 leading-relaxed animate-fade-in-delay-2 line-clamp-2 sm:line-clamp-3 md:line-clamp-none font-medium backdrop-blur-[2px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] max-w-prose">
                                    {banner.description}
                                </p>

                                
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Arrows - Hidden on mobile, visible on tablet+ */}
            <button
                onClick={prevSlide}
                className="hidden sm:flex absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 z-10 group"
                aria-label="Previous slide"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>
            <button
                onClick={nextSlide}
                className="hidden sm:flex absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full items-center justify-center transition-all duration-300 z-10 group"
                aria-label="Next slide"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>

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