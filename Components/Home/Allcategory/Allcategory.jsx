'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Allcategory = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Generate slug from category name (supports Bengali)
    const getCategorySlug = (name) => {
        return name
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w\u0980-\u09FF\-]+/g, '')
            .replace(/\-\-+/g, '-');
    };

    // Get category icon from database
    const getCategoryIcon = (category) => {
        return category.icon || null;
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://saidpur1server.vercel.app';
                const url = apiBaseUrl + '/api/categories';
                console.log('Fetching from:', url);
                console.log('API Base URL:', apiBaseUrl);
                
                const response = await fetch(url, {
                    method: 'GET',
                    cache: 'no-store',
                    headers: {
                        'Cache-Control': 'no-cache',
                        'Content-Type': 'application/json'
                    }
                });
                
                console.log('Response status:', response.status);
                
                if (response.ok) {
                    const data = await response.json();
                    console.log('Categories data:', data);
                    if (data.success) {
                        // Filter active categories that should be displayed in Allcategory section
                        const allCategories = data.data
                            .filter(cat => cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both'));
                        
                        setCategories(allCategories);
                    }
                } else {
                    console.error('Response not OK:', response.status, response.statusText);
                    const errorText = await response.text();
                    console.error('Error response:', errorText);
                }
            } catch (error) {
                console.error('Fetch error details:', {
                    message: error.message,
                    stack: error.stack,
                    name: error.name
                });
                setCategories([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) {
        return (
            <section className="py-4 sm:py-6 md:py-8">
                <div className="mx-auto">
                    <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
                        {[...Array(18)].map((_, idx) => (
                            <div key={idx} className="flex flex-col items-center justify-center animate-pulse">
                                <div className="mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md bg-gray-200"></div>
                                <div className="h-4 w-16 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-4 sm:py-6 md:py-8 ">
            <div className=" mx-auto ">
              

                {/* Categories Grid - Responsive */}
                <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
                    {categories.map((category) => (
                        <Link
                            href={`/category/${getCategorySlug(category.name)}`}
                            key={category._id}
                            className="group block"
                        >
                            {/* Content */}
                            <div className="relative flex flex-col items-center justify-center">
                                {/* Icon Container */}
                                <div className="mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center">
                                    {getCategoryIcon(category) ? (
                                        <Image
                                            src={getCategoryIcon(category)}
                                            alt={category.name}
                                            width={80}
                                            height={80}
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-4xl">
                                            📂
                                        </div>
                                    )}
                                </div>
                                
                                {/* Category Name */}
                                <h3 className="text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1">
                                    {category.name}
                                </h3>
                                
                                {/* Subcategory Count Badge */}
                                {category.subcategories && category.subcategories.length > 0 && (
                                    <span className="mt-1 text-[10px] text-blue-600 font-medium flex items-center gap-1">
                                        {category.subcategories.length}
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

             
            </div>

            {/* Custom Animation Styles */}
            <style jsx>{`
                @keyframes shimmer {
                    0% {
                        transform: translateX(-100%);
                    }
                    100% {
                        transform: translateX(100%);
                    }
                }
            `}</style>
        </section>
    );
};

export default Allcategory;