'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const page = () => {
    const categories = [
        {
            id: 1,
            name: 'ক্যাটারিং সার্ভিস',
            icon: '/wedding/catering.png',
            link: '/category/wedding/catering',
            bgLight: 'bg-orange-50',
        },
        {
            id: 2,
            name: 'বাবুর্চি',
            icon: '/wedding/cooking.png',
            link: '/category/wedding/chef',
            bgLight: 'bg-red-50',
        },
        {
            id: 3,
            name: 'ফটোগ্রাফার',
            icon: '/wedding/photographer.png',
            link: '/category/wedding/photographer',
            bgLight: 'bg-blue-50',
        },
        {
            id: 4,
            name: 'ইভেন্ট ম্যানেজমেন্ট',
            icon: '/wedding/banner.png',
            link: '/category/wedding/event',
            bgLight: 'bg-purple-50',
        },
        {
            id: 5,
            name: 'কমিউনিটি সেন্টার',
            icon: '/wedding/community-center.png',
            link: '/category/wedding/community',
            bgLight: 'bg-teal-50',
        },
        {
            id: 6,
            name: 'ডেকোরেটর',
            icon: '/wedding/balloons.png',
            link: '/category/wedding/decorator',
            bgLight: 'bg-pink-50',
        },
        {
            id: 7,
            name: 'লাইট, সাউন্ড',
            icon: '/wedding/sound-system.png',
            link: '/category/wedding/light-sound',
            bgLight: 'bg-yellow-50',
        },
        {
            id: 8,
            name: 'আলপনা শিল্পী',
            icon: '/wedding/palette.png',
            link: '/category/wedding/alpona',
            bgLight: 'bg-rose-50',
        },
        {
            id: 9,
            name: 'পার্লার',
            icon: '/wedding/makeup.png',
            link: '/category/wedding/parlor',
            bgLight: 'bg-fuchsia-50',
        },
        {
            id: 10,
            name: 'মেহেদি আর্টিস্ট',
            icon: '/wedding/henna-painted-hand.png',
            link: '/category/wedding/mehendi',
            bgLight: 'bg-amber-50',
        },
        {
            id: 11,
            name: 'ব্যান্ড পার্টি',
            icon: '/wedding/marching-band.png',
            link: '/category/wedding/band',
            bgLight: 'bg-indigo-50',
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