'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Allcategory = () => {
    const categories = [
     
        {
            id: 9,
            name: 'রক্ত',
            icon: '/icons/blood.png',
            link: '/blood',
            bgLight: 'bg-red-50',
        },
             {
            id: 17,
            name: 'মিস্ত্রি সেবা',
            icon: '/icons/mechanic.png',
            link: 'category/mistri',
            bgLight: 'bg-slate-50',
        },
    
        {
            id: 11,
            name: 'বিবাহ সেবা',
            icon: '/icons/couple.png',
            link: 'category/wedding',
            bgLight: 'bg-pink-50',
        },
        {
            id: 12,
            name: 'গাড়ি ভাড়া',
            icon: '/icons/car-wash.png',
            link: 'category/car-rent',
            bgLight: 'bg-blue-50',
        },
         {
            id: 14,
            name: 'থানা পুলিশ',
            icon: '/icons/policeman.png',
            link: '/police',
            bgLight: 'bg-gray-50',
        },
           {
            id: 22,
            name: 'হোটেল',
            icon: '/icons/5-stars.png',
            link: '/hotel',
            bgLight: 'bg-amber-50',
        },
          {
            id: 23,
            name: 'রেস্টুরেন্ট ',
            icon: '/icons/restaurant.png',
            link: '/restaurant',
            bgLight: 'bg-orange-50',
        },
          {
            id: 15,
            name: 'পৌর সেবা',
            icon: '/icons/municipal.png',
            link: '/municipal',
            bgLight: 'bg-green-50',
        },
           {
            id: 25,
            name: 'শিক্ষা প্রতিষ্ঠান',
            icon: '/icons/university.png',
            link: 'category/education',
            bgLight: 'bg-sky-50',
        },
         {
            id: 21,
            name: 'শিক্ষক',
            icon: '/icons/teacher.png',
            link: '/teacher',
            bgLight: 'bg-teal-50',
        },
            {
            id: 10,
            name: 'ডায়াগনস্টিক সেবা',
            icon: '/icons/diagnostics.png',
            link: '/diagnostic',
            bgLight: 'bg-cyan-50',
        },
        {
            id: 13,
            name: 'কুরিয়ার সেবা',
            icon: '/icons/delivery-courier.png',
            link: '/courier',
            bgLight: 'bg-orange-50',
        },
          {
            id: 4,
            name: 'ট্রেন',
            icon: '/icons/train.png',
            link: '/train',
            bgLight: 'bg-purple-50',
        },
       
      
        {
            id: 16,
            name: 'বিদ্যুৎ অফিস',
            icon: '/icons/idea.png',
            link: '/electricity',
            bgLight: 'bg-yellow-50',
        },
   
        {
            id: 18,
            name: 'জরুরি সেবা',
            icon: '/icons/service.png',
            link: '/emergency',
            bgLight: 'bg-red-50',
        },
        {
            id: 19,
            name: 'চাকরি',
            icon: '/icons/job.png',
            link: '/job',
            bgLight: 'bg-indigo-50',
        },
        {
            id: 20,
            name: 'উদ্যোক্তা',
            icon: '/icons/entrepreneur.png',
            link: '/entrepreneur',
            bgLight: 'bg-purple-50',
        },
       
     
      
        {
            id: 24,
            name: 'ফ্ল্যাট ও জমি',
            icon: '/icons/office.png',
            link: '/property',
            bgLight: 'bg-lime-50',
        },
     
        {
            id: 26,
            name: 'আজকের সৈয়দপুর',
            icon: '/icons/newspaper.png',
            link: '/news',
            bgLight: 'bg-violet-50',
        },
    ];

    return (
        <section className="py-4 sm:py-6 md:py-8 ">
            <div className=" mx-auto ">
              

                {/* Categories Grid - Responsive */}
                <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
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

export default Allcategory;