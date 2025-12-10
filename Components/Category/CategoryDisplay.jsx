'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const CategoryDisplay = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories');
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    // Filter only active categories
                    const activeCategories = data.data.filter(cat => cat.status === 'active');
                    setCategories(activeCategories);
                }
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCategorySlug = (name) => {
        return name
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\u0980-\u09FF\-]+/g, '')
            .replace(/\-\-+/g, '-')
            .replace(/^-+|-+$/g, '');
    };

    const getColorClass = (index) => {
        const colors = [
            'from-blue-500 to-blue-600',
            'from-green-500 to-green-600',
            'from-purple-500 to-purple-600',
            'from-pink-500 to-pink-600',
            'from-indigo-500 to-indigo-600',
            'from-red-500 to-red-600',
            'from-yellow-500 to-yellow-600',
            'from-teal-500 to-teal-600',
            'from-orange-500 to-orange-600'
        ];
        return colors[index % colors.length];
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-4">
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-4 border-[#0F3A47] rounded-full animate-spin border-t-transparent"></div>
                    </div>
                    <p className="text-gray-600 font-medium">লোড হচ্ছে...</p>
                </div>
            </div>
        );
    }

    if (categories.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                </div>
                <p className="text-gray-700 text-xl font-semibold mb-2">কোন ক্যাটাগরি পাওয়া যায়নি</p>
            </div>
        );
    }

    return (
        <section className="py-12 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        সকল ক্যাটাগরি
                    </h2>
                    <p className="text-gray-600 text-lg">
                        আপনার প্রয়োজনীয় সেবা খুঁজে নিন
                    </p>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                    {categories.map((category, index) => (
                        <Link
                            key={category._id}
                            href={'/category/' + getCategorySlug(category.name)}
                            className="group"
                        >
                            <div className="relative bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                                {/* Icon/Emoji Display */}
                                <div className={'w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ' + getColorClass(index) + ' flex items-center justify-center text-3xl group-hover:scale-110 transition-transform'}>
                                    {category.icon || '📂'}
                                </div>

                                {/* Category Name */}
                                <h3 className="text-center text-sm md:text-base font-bold text-gray-900 group-hover:text-[#0F3A47] transition-colors mb-2">
                                    {category.name}
                                </h3>

                                {/* Subcategory Count Badge */}
                                {category.subcategories && category.subcategories.length > 0 && (
                                    <div className="text-center">
                                        <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">
                                            {category.subcategories.length} ধরণ
                                        </span>
                                    </div>
                                )}

                                {/* Hover Arrow */}
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-5 h-5 text-[#0F3A47]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryDisplay;
