'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const page = () => {
    const categories = [
        {
            id: 1,
            name: 'রাজ মিস্ত্রি',
            icon: '/mistri/worker.png',
            link: '/category/mistri/raj',
            bgLight: 'bg-orange-50',
        },
        {
            id: 2,
            name: 'কাঠ মিস্ত্রি',
            icon: '/mistri/carpenter.png',
            link: '/category/mistri/wood',
            bgLight: 'bg-amber-50',
        },
        {
            id: 3,
            name: 'রং মিস্ত্রি',
            icon: '/mistri/painter.png',
            link: '/category/mistri/painter',
            bgLight: 'bg-blue-50',
        },
        {
            id: 4,
            name: 'টিউবওয়েল মিস্ত্রি',
            icon: '/mistri/water.png',
            link: '/category/mistri/tubewell',
            bgLight: 'bg-cyan-50',
        },
        {
            id: 5,
            name: 'স্যানিটারি মিস্ত্রি',
            icon: '/mistri/toilet.png',
            link: '/category/mistri/sanitary',
            bgLight: 'bg-teal-50',
        },
        {
            id: 6,
            name: 'টাইলস মিস্ত্রি',
            icon: '/mistri/tile.png',
            link: '/category/mistri/tiles',
            bgLight: 'bg-slate-50',
        },
        {
            id: 7,
            name: 'গ্রীল মিস্ত্রি',
            icon: '/mistri/window.png',
            link: '/category/mistri/grill',
            bgLight: 'bg-gray-50',
        },
        {
            id: 8,
            name: 'থাই মিস্ত্রি',
            icon: '/mistri/window1.png',
            link: '/category/mistri/thai',
            bgLight: 'bg-stone-50',
        },
        {
            id: 9,
            name: 'গাড়ি সার্ভিসিং',
            icon: '/mistri/maintenance.png',
            link: '/category/mistri/car',
            bgLight: 'bg-red-50',
        },
        {
            id: 10,
            name: 'বাইকের মিস্ত্রি',
            icon: '/mistri/motorbike.png',
            link: '/category/mistri/bike',
            bgLight: 'bg-orange-50',
        },
        {
            id: 11,
            name: 'WiFi টেকনিশিয়ান',
            icon: '/mistri/wifi.png',
            link: '/category/mistri/wifi',
            bgLight: 'bg-blue-50',
        },
        {
            id: 12,
            name: 'এসি সার্ভিসিং',
            icon: '/mistri/air-conditioner.png',
            link: '/category/mistri/ac',
            bgLight: 'bg-sky-50',
        },
        {
            id: 13,
            name: 'ফ্রিজ সার্ভিসিং',
            icon: '/mistri/fridge.png',
            link: '/category/mistri/fridge',
            bgLight: 'bg-cyan-50',
        },
        {
            id: 14,
            name: 'ইন্টেরিয়র মিস্ত্রি',
            icon: '/mistri/staircase.png',
            link: '/category/mistri/interior',
            bgLight: 'bg-purple-50',
        },
        {
            id: 15,
            name: 'ইলেক্ট্রিশিয়ান',
            icon: '/mistri/electrician.png',
            link: '/category/mistri/electrician',
            bgLight: 'bg-yellow-50',
        },
        {
            id: 16,
            name: 'মোবাইল সার্ভিসিং',
            icon: '/mistri/customer-service.png',
            link: '/category/mistri/mobile',
            bgLight: 'bg-indigo-50',
        },
        {
            id: 17,
            name: 'কম্পিউটার সার্ভিসিং',
            icon: '/mistri/digital-services.png',
            link: '/category/mistri/computer',
            bgLight: 'bg-blue-50',
        },
        {
            id: 18,
            name: 'CCTV সার্ভিসিং',
            icon: '/mistri/security-camera.png',
            link: '/category/mistri/cctv',
            bgLight: 'bg-gray-50',
        },
        {
            id: 19,
            name: 'টিভি সার্ভিসিং',
            icon: '/mistri/smart-tv.png',
            link: '/category/mistri/tv',
            bgLight: 'bg-slate-50',
        },
        {
            id: 20,
            name: 'অন্যান্য সার্ভিস',
            icon: '/mistri/construction-worker.png',
            link: '/category/mistri/others',
            bgLight: 'bg-emerald-50',
        },
    ];

    return (
        <section className="py-4 sm:py-6 md:py-8 ">
            <div className="container mx-auto ">
              

                {/* Categories Grid - Mobile: 2 rows x 4 columns, Desktop: 1 row x 8 columns */}
                <div className="grid pt-16 grid-cols-4 lg:grid-cols-8 ">
                    {categories.map((category) => (
                        <Link
                            href={category.link}
                            key={category.id}
                            className="group"
                        >
                                
                                {/* Content */}
                                <div className="relative  flex flex-col items-center justify-center ">
                                    {/* Icon Container */}
                                    <div className={`mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-md flex items-center justify-center`}>
                                        <Image
                                            src={category.icon}
                                            alt={category.name}
                                            width={80}
                                            height={80}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    
                                    {/* Category Name */}
                                    <h3 className="text-xs sm:text-sm md:text-base lg:text-sm font-bold text-gray-800  text-center transition-colors duration-300 leading-snug px-1">
                                        {category.name}
                                    </h3>

                                    {/* Hover Arrow */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                                        <svg className="w-5 h-5 text-white animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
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

export default page;