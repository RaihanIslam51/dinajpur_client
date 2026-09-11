'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const SubcategoriesPage = () => {
    const params = useParams();
    const [category, setCategory] = useState(null);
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
        const fetchCategory = async () => {
            try {
                setLoading(true);
                const response = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/categories');
                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        // Find category by slug
                        const foundCategory = data.data.find(cat => {
                            const catSlug = cat.name
                                .toLowerCase()
                                .replace(/\s+/g, '-')
                                .replace(/[^\w\u0980-\u09FF\-]+/g, '')
                                .replace(/\-\-+/g, '-');
                            return catSlug === params.slug && cat.status === 'active';
                        });
                        
                        setCategory(foundCategory);
                    }
                }
            } catch (error) {
                console.error('Error fetching category:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategory();
    }, [params]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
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

    if (!category) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-xl text-gray-600">ক্যাটাগরি পাওয়া যায়নি</p>
                    <Link href="/" className="text-[#0F3A47] hover:underline mt-4 inline-block">
                        হোম পেজে ফিরে যান
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-3 mb-4">
                        <Link href="/" className="text-white/80 hover:text-white transition-colors">
                            হোম
                        </Link>
                        <span className="text-white/60">/</span>
                        <span className="text-white font-semibold">{category.name}</span>
                    </div>
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                            <Image
                                src={`/icons/${getCategoryIcon(category.name)}`}
                                alt={category.name}
                                width={48}
                                height={48}
                                className="w-12 h-12 object-contain"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold">
                                {category.name}
                            </h1>
                            <p className="text-white/90 text-lg mt-1">
                                {category.subcategories?.length || 0}টি উপবিভাগ
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subcategories Grid */}
            <div className="container mx-auto px-4 py-8">
                {category.subcategories && category.subcategories.length > 0 ? (
                    <>
                      

                        {/* Subcategories Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {category.subcategories.map((subcategory, index) => {
                                const subName = typeof subcategory === 'string' ? subcategory : subcategory.name;
                                const isRajMistri = subName === 'রাজ মিস্ত্রি' || subName === 'raj-mistri';
                                const isCarpenter = subName === 'কার্পেন্টার মিস্ত্রি' || subName === 'carpenter-mistri';
                                const isRang = subName === 'রং মিস্ত্রি' || subName === 'rang-mistri';
                                const isNolkup = subName === 'নলকূপ মিস্ত্রি' || subName === 'প্লাম্বিং/নলকূপ মিস্ত্রি' || subName === 'nolkup-mistri';
                                const isSanitary = subName === 'স্যানিটারি মিস্ত্রি' || subName === 'sanitary-mistri';
                                const isTiles = subName === 'টাইলস মিস্ত্রি' || subName === 'tiles-mistri';
                                const isGariServicing = subName === 'গাড়ী সার্ভিসিং' || subName === 'গাড়ি সার্ভিসিং' || subName === 'gari-servicing';
                                const isBike = subName === 'বাইকের মিস্ত্রি' || subName === 'বাইক মিস্ত্রি' || subName === 'bike-mistri';
                                const isWifi = subName === 'WiFi টেকনিশিয়ান' || subName === 'ওয়াইফাই টেকনিশিয়ান' || subName === 'wifi-technician';
                                const linkHref = isRajMistri 
                                    ? '/mistri-seba/raj-mistri' 
                                    : isCarpenter
                                    ? '/mistri-seba/carpenter-mistri'
                                    : isRang
                                    ? '/mistri-seba/rang-mistri'
                                    : isNolkup
                                    ? '/mistri-seba/nolkup-mistri'
                                    : isSanitary
                                    ? '/mistri-seba/sanitary-mistri'
                                    : isTiles
                                    ? '/mistri-seba/tiles-mistri'
                                    : isGariServicing
                                    ? '/mistri-seba/gari-servicing'
                                    : isBike
                                    ? '/mistri-seba/bike-mistri'
                                    : isWifi
                                    ? '/mistri-seba/wifi-technician'
                                    : `/category/${getCategorySlug(category.name)}?subcategory=${encodeURIComponent(subName)}`;

                                return (
                                    <Link
                                        key={index}
                                        href={linkHref}
                                        className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                                    >
                                    <div className="p-6">
                                        {/* Icon */}
                                        <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <svg className="w-8 h-8 text-[#0F3A47]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
                                            </svg>
                                        </div>

                                        {/* Subcategory Name */}
                                        <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-[#0F3A47] transition-colors line-clamp-2">
                                            {subName}
                                        </h3>

                                        {/* Arrow */}
                                        <div className="flex items-center text-sm text-gray-500 group-hover:text-[#0F3A47] transition-colors">
                                            <span>বিস্তারিত দেখুন</span>
                                            <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Hover Effect Bar */}
                                    <div className="h-1 bg-gradient-to-r from-[#0F3A47] to-[#1a5a6b] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </Link>
                            );
                        })}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-lg">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                            </svg>
                        </div>
                        <p className="text-gray-700 text-xl font-semibold mb-2">কোন উপবিভাগ নেই</p>
                        <p className="text-gray-500">এই ক্যাটাগরিতে কোন উপবিভাগ যোগ করা হয়নি</p>
                        <Link
                            href="/"
                            className="inline-block mt-6 px-6 py-3 bg-[#0F3A47] text-white rounded-xl hover:bg-[#1a5a6b] transition-colors"
                        >
                            হোম পেজে ফিরে যান
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SubcategoriesPage;
