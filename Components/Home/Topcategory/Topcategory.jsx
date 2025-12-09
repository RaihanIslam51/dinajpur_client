'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Topcategory = () => {
    const categories = [
        {
            id: 1,
            name: 'ডাক্তার',
            icon: '/icons/doctor.png',
            link: 'category/doctor',
            bgLight: 'bg-blue-50',
        },
        {
            id: 2,
            name: 'হাসপাতাল',
            icon: '/icons/hospital.png',
            link: '/hospital',
            bgLight: 'bg-red-50',
        },
        {
            id: 3,
            name: 'বাস',
            icon: '/icons/bus.png',
            link: '/bus',
            bgLight: 'bg-green-50',
        },
        {
            id: 4,
            name: 'আজকের বাজার',
            icon: '/icons/market.png',
            link: '/market',
            bgLight: 'bg-purple-50',
        },
        {
            id: 5,
            name: 'দর্শনীয় স্থান',
            icon: '/icons/park.png',
            link: '/tourist-spots',
            bgLight: 'bg-amber-50',
        },
        {
            id: 7,
            name: 'বাসা ভাড়া',
            icon: '/icons/residential.png',
            link: '/rental',
            bgLight: 'bg-indigo-50',
        },
        {
            id: 8,
            name: 'কেনাকাটা',
            icon: '/icons/shop.png',
            link: 'category/shopping',
            bgLight: 'bg-pink-50',
        },
        {
            id: 9,
            name: 'ফায়ার সার্ভিস',
            icon: '/icons/car.png',
            link: '/fire-service',
            bgLight: 'bg-orange-50',
        },
    ];

    return (
        <section className="py-4 sm:py-6 md:py-8 ">
            <div className=" mx-auto ">
              

                {/* Categories Grid - Mobile: 2 rows x 4 columns, Desktop: 1 row x 8 columns */}
                <div className="grid grid-cols-4 lg:grid-cols-8 ">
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

export default Topcategory;