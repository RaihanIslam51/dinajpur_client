'use client';
import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Featured = () => {
    const scrollContainerRef = useRef(null);
    const [selectedNews, setSelectedNews] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [featuredNews, setFeaturedNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch featured items from database
    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setLoading(true);
                setError(null);
                const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';
                const url = `${apiBaseUrl}/api/featured`;
                console.log('Fetching featured from:', url);
                
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
                
                const response = await fetch(url, {
                    method: 'GET',
                    cache: 'no-store',
                    headers: {
                        'Cache-Control': 'no-cache',
                        'Content-Type': 'application/json'
                    },
                    signal: controller.signal
                }).finally(() => clearTimeout(timeoutId));
                
                console.log('Featured response status:', response.status);
                
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Featured response not OK:', response.status, response.statusText);
                    console.error('Featured error response:', errorText);
                    throw new Error(`Failed to fetch featured items: ${response.status} ${response.statusText}`);
                }
                
                const data = await response.json();
                console.log('Featured data:', data);
                
                if (data.success && data.data) {
                    // Filter only active items and format for display
                    const activeItems = data.data
                        .filter(item => item.status === 'active')
                        .map(item => ({
                            id: item._id,
                            image: item.imageUrl,
                            title: item.title,
                            subtitle: item.subtitle || '',
                            description: item.description || item.subtitle || item.title,
                            date: new Date(item.createdAt).toLocaleDateString('bn-BD', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            }),
                            category: item.subtitle || 'ফিচার',
                            link: item.link || '#',
                        }));
                    setFeaturedNews(activeItems);
                } else {
                    setFeaturedNews([]);
                }
            } catch (err) {
                console.error('Featured fetch error details:', {
                    message: err.message,
                    stack: err.stack,
                    name: err.name,
                    type: err.name === 'AbortError' ? 'Timeout' : 'Network Error'
                });
                
                if (err.name === 'AbortError') {
                    setError('Request timeout - server took too long to respond');
                } else if (err.message === 'Failed to fetch') {
                    setError('Network error - Unable to connect to server. Please check your internet connection.');
                } else {
                    setError(err.message);
                }
                setFeaturedNews([]);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    const openModal = (news) => {
        setSelectedNews(news);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedNews(null);
    };

    // Handle body scroll lock
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

    // Automatic horizontal scrolling
    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return;

        let scrollInterval;
        const startAutoScroll = () => {
            scrollInterval = setInterval(() => {
                if (scrollContainer) {
                    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
                    const currentScroll = scrollContainer.scrollLeft;

                    if (currentScroll >= maxScroll) {
                        // Reset to beginning
                        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        // Scroll to next item
                        scrollContainer.scrollBy({ left: scrollContainer.clientWidth, behavior: 'smooth' });
                    }
                }
            }, 4000); // Change slide every 4 seconds
        };

        startAutoScroll();

        // Pause on hover
        const handleMouseEnter = () => clearInterval(scrollInterval);
        const handleMouseLeave = () => startAutoScroll();

        scrollContainer.addEventListener('mouseenter', handleMouseEnter);
        scrollContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            clearInterval(scrollInterval);
            if (scrollContainer) {
                scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
                scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [isModalOpen]);

    return (
        <section className=" bg-linear-to-b from-white to-gray-50">
            <div className=" mx-auto ">
               
                {/* Loading State */}
                {loading && (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <div className="relative w-16 h-16 mx-auto mb-4">
                                <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
                                <div className="absolute top-0 left-0 w-full h-full border-4 border-[#0F3A47] rounded-full animate-spin border-t-transparent"></div>
                            </div>
                            <p className="text-gray-600 font-medium">লোড হচ্ছে...</p>
                        </div>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <p className="text-gray-700 text-lg font-semibold mb-2">তথ্য লোড করতে সমস্যা হয়েছে</p>
                        <p className="text-gray-500">দয়া করে পরে আবার চেষ্টা করুন</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && featuredNews.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                            </svg>
                        </div>
                        <p className="text-gray-700 text-lg font-semibold mb-2">কোন ফিচার পাওয়া যায়নি</p>
                        <p className="text-gray-500">শীঘ্রই নতুন ফিচার যুক্ত করা হবে</p>
                    </div>
                )}

                {/* Horizontal Scrolling Container */}
                {!loading && !error && featuredNews.length > 0 && (
                    <div className="relative">
                        <div
                            ref={scrollContainerRef}
                            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth "
                            style={{
                                scrollSnapType: 'x mandatory',
                            }}
                        >
                        {featuredNews.map((news) => (
                            <div
                                key={news.id}
                                className="shrink-0 w-[calc(50%-8px)] md:w-[calc(25%-18px)] group cursor-pointer"
                                style={{ scrollSnapAlign: 'start' }}
                                onClick={() => openModal(news)}
                            >
                                <div className="relative  rounded-md overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-32 sm:h-36 md:h-40 lg:h-44 xl:h-48">
                                    {/* Background Image */}
                                    <Image
                                        src={news.image}
                                        alt={news.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/20"></div>

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between">
                                        {/* Top: Category Badge */}
                                        <div className="flex justify-between items-start">
                                            <div className="bg-[#0F3A47] text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg backdrop-blur-sm">
                                                {news.category}
                                            </div>
                                        </div>

                                        {/* Bottom: Content */}
                                        <div>
                                           

                                            {/* Title */}
                                            <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1.5 sm:mb-2 line-clamp-2 group-hover:text-emerald-300 transition-colors duration-300 drop-shadow-lg leading-tight">
                                                {news.title}
                                            </h3>
                                            {/* Read More Link */}
                                            <div className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold group-hover:gap-2.5 transition-all duration-300 border border-white/20">
                                                <span>বিস্তারিত</span>
                                                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                   
                </div>
                )}

              
            </div>

            {/* Modal */}
            {isModalOpen && selectedNews && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
                    onClick={closeModal}
                >
                    <div 
                        className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 hover:bg-red-500 rounded-full shadow-lg transition-all duration-300 group"
                            aria-label="Close modal"
                        >
                            <svg className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>

                        {/* Modal Image */}
                        <div className="relative h-64 sm:h-80 md:h-96 w-full">
                            <Image
                                src={selectedNews.image}
                                alt={selectedNews.title}
                                fill
                                className="object-cover rounded-t-2xl"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent rounded-t-2xl"></div>
                            
                            {/* Category Badge */}
                            <div className="absolute top-4 left-4">
                                <div className="bg-[#0F3A47] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                    {selectedNews.category}
                                </div>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-6 sm:p-8">
                            {/* Date */}
                            <div className="flex items-center gap-2 text-sm text-[#0F3A47] font-medium mb-4">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                                </svg>
                                <span>{selectedNews.date}</span>
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                                {selectedNews.title}
                            </h2>

                            {/* Description */}
                            <div className="prose prose-lg max-w-none">
                                <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                                    {selectedNews.description}
                                </p>
                            </div>

                            {/* Action Button */}
                            <div className="flex justify-end mt-6">
                                <Link
                                    href={selectedNews.link}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F3A47] hover:to-teal-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                                >
                                    <span>সম্পূর্ণ খবর পড়ুন</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Hide Scrollbar */}
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }
                
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
                
                .animate-slideUp {
                    animation: slideUp 0.4s ease-out;
                }
            `}</style>
        </section>
    );
};

export default Featured;