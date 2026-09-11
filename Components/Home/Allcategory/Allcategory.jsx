'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { fetchWithCache, getCachedDataSync } from '@/lib/cache';

const Allcategory = () => {
    let rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    if (!rawApiUrl.endsWith('/api') && !rawApiUrl.includes('/api/')) {
        rawApiUrl = rawApiUrl.replace(/\/+$/, '') + '/api';
    }
    const apiBaseUrl = rawApiUrl.replace(/\/+$/, '');
    const categoriesUrl = `${apiBaseUrl}/categories`;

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
        // Immediate sync cache hydration on client mount
        try {
            const cached = getCachedDataSync(categoriesUrl);
            if (cached && cached.success && Array.isArray(cached.data)) {
                const allCategories = cached.data.filter(cat => cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both'));
                if (allCategories.length > 0) {
                    setCategories(allCategories);
                    setLoading(false);
                }
            }
        } catch (e) {}

        const fetchCategories = async () => {
            try {
                const data = await fetchWithCache(categoriesUrl);

                if (data && data.success && Array.isArray(data.data)) {
                    const allCategories = data.data
                        .filter(cat => cat.status === 'active' && (cat.displayIn === 'allcategory' || cat.displayIn === 'both'));

                    setCategories(allCategories);
                }
            } catch (error) {
                console.error('Fetch error:', error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [categoriesUrl]);

    if (loading) {
        return (
            <section className="py-4 sm:py-6 md:py-8">
                <div className="container mx-auto ">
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
        <section className="py-4 sm:py-6 md:py-8">
            <div className="container mx-auto ">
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
                                            unoptimized={true}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-4xl">
                                            📂
                                        </div>
                                    )}
                                </div>

                                {/* Category Name */}
                                <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-[#111111] group-hover:text-[#0E7C7B] text-center transition-colors duration-300 leading-snug px-1">
                                    {category.name}
                                </h3>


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