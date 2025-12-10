'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Topcategory = () => {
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

    // Map category names to icon filenames
    const getCategoryIcon = (name) => {
        const iconMap = {
            'ডাক্তার': 'doctor.png',
            'হাসপাতাল': 'hospital.png',
            'বাস সেবা': 'bus.png',
            'গাড়ি ভাড়া': 'car-wash.png',
            'আজকের বাজার দর': 'market.png',
            'দর্শনীয় স্থান': 'park.png',
            'বাসা ভাড়া': 'residential.png',
            'কেনাকাটা': 'shop.png',
            'ফায়ার সার্ভিস': 'car.png',
            'রক্ত সেবা': 'blood.png',
            'মিস্ত্রি সেবা': 'mechanic.png',
            'বিবাহ সেবা': 'couple.png',
            'থানা পুলিশ': 'policeman.png',
            'হোটেল': '5-stars.png',
            'রেস্টুরেন্ট': 'restaurant.png',
            'পৌরসেবা': 'municipal.png',
            'শিক্ষা প্রতিষ্ঠান': 'university.png',
            'শিক্ষক তালিকা': 'teacher.png',
            'ডায়াগনস্টিক সেন্টার': 'diagnostics.png',
            'কুরিয়ার সেবা': 'delivery-courier.png',
            'ট্রেন সেবা': 'train.png',
            'বিদ্যুৎ অফিস': 'idea.png',
            'জরুরি সেবা': 'service.png',
            'চাকরি তথ্য': 'job.png',
            'উদ্যোক্তা কর্নার': 'entrepreneur.png',
            'ফ্ল্যাট ও জমি': 'office.png',
        };
        return iconMap[name] || 'default.png';
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/api/categories');
                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        // Define top categories to show
                        const topCategoryNames = [
                            'ডাক্তার',
                            'হাসপাতাল',
                            'বাস সেবা',
                            'আজকের বাজার দর',
                            'দর্শনীয় স্থান',
                            'বাসা ভাড়া',
                            'কেনাকাটা',
                            'ফায়ার সার্ভিস'
                        ];
                        
                        // Filter active categories that match the top category names
                        const activeCategories = data.data
                            .filter(cat => cat.status === 'active' && topCategoryNames.includes(cat.name));
                        
                        // Sort to maintain the order defined in topCategoryNames
                        const sortedCategories = topCategoryNames
                            .map(name => activeCategories.find(cat => cat.name === name))
                            .filter(cat => cat !== undefined);
                        
                        setCategories(sortedCategories);
                    }
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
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
                    <div className="grid grid-cols-4 lg:grid-cols-8">
                        {[...Array(8)].map((_, idx) => (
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
              

                {/* Categories Grid - Mobile: 2 rows x 4 columns, Desktop: 1 row x 8 columns */}
                <div className="grid grid-cols-4 lg:grid-cols-8 ">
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
                                    <Image
                                        src={`/icons/${getCategoryIcon(category.name)}`}
                                        alt={category.name}
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            e.target.src = '/icons/default.png';
                                        }}
                                    />
                                </div>
                                
                                {/* Category Name */}
                                <h3 className="text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800 text-center transition-colors duration-300 leading-snug px-1">
                                    {category.name}
                                </h3>
                                
                                {/* Subcategory Count Badge */}
                                {category.subcategories && category.subcategories.length > 0 && (
                                    <span className="mt-1 text-[10px] text-blue-600 font-medium flex items-center gap-1">
                                        {category.subcategories.length} উপবিভাগ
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

export default Topcategory;