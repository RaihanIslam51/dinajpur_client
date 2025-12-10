'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const page = () => {
 const categories = [
        {
            id: 1,
            name: 'হৃদরোগ বিশেষজ্ঞ',
            icon: '/doctor/physician.png',
            link: '/category/doctor/cardiology',
            bgLight: 'bg-red-50',
        },
        {
            id: 2,
            name: 'পাইলস বিশেষজ্ঞ',
            icon: '/doctor/surgery-tools.png',
            link: '/category/doctor/piles',
            bgLight: 'bg-orange-50',
        },
        {
            id: 3,
            name: 'ডেন্টিস্ট',
            icon: '/doctor/dental-checkup.png',
            link: '/category/doctor/dentist',
            bgLight: 'bg-blue-50',
        },
        {
            id: 4,
            name: 'চর্ম ও যৌন রোগ বিশেষজ্ঞ',
            icon: '/doctor/doctor2.png',
            link: '/category/doctor/dermatology',
            bgLight: 'bg-pink-50',
        },
        {
            id: 5,
            name: 'ডায়াবেটিস ও হরমোন',
            icon: '/doctor/glucose-meter.png',
            link: '/category/doctor/diabetes',
            bgLight: 'bg-purple-50',
        },
        {
            id: 6,
            name: 'নাক, কান ও গলা বিশেষজ্ঞ',
            icon: '/doctor/audiologist.png',
            link: '/category/doctor/ent',
            bgLight: 'bg-teal-50',
        },
        {
            id: 7,
            name: 'চক্ষু বিশেষজ্ঞ',
            icon: '/doctor/ophthalmologist.png',
            link: '/category/doctor/eye',
            bgLight: 'bg-cyan-50',
        },
        {
            id: 8,
            name: 'লিভার বিশেষজ্ঞ',
            icon: '/doctor/liver.png',
            link: '/category/doctor/liver',
            bgLight: 'bg-amber-50',
        },
        {
            id: 9,
            name: 'ইউরোলজি',
            icon: '/doctor/urology.png',
            link: '/category/doctor/urology',
            bgLight: 'bg-indigo-50',
        },
        {
            id: 10,
            name: 'সার্জারি',
            icon: '/doctor/surgery-tools.png',
            link: '/category/doctor/surgery',
            bgLight: 'bg-gray-50',
        },
        {
            id: 11,
            name: 'গাইনি বিশেষজ্ঞ',
            icon: '/doctor/baby.png',
            link: '/category/doctor/gynecology',
            bgLight: 'bg-rose-50',
        },
      
        {
            id: 13,
            name: 'হোমিওপ্যাথী',
            icon: '/doctor/drug.png',
            link: '/category/doctor/homeopathy',
            bgLight: 'bg-green-50',
        },
        {
            id: 14,
            name: 'লেজার সার্জারি',
            icon: '/doctor/doctor2.png',
            link: '/category/doctor/laser',
            bgLight: 'bg-violet-50',
        },
        {
            id: 15,
            name: 'মেডিসিন বিশেষজ্ঞ',
            icon: '/doctor/drugs.png',
            link: '/category/doctor/medicine',
            bgLight: 'bg-blue-50',
        },
        {
            id: 16,
            name: 'কিডনি রোগ বিশেষজ্ঞ',
            icon: '/doctor/kidney.png',
            link: '/category/doctor/kidney',
            bgLight: 'bg-orange-50',
        },
        {
            id: 17,
            name: 'নিউরো সার্জারি',
            icon: '/doctor/surgery-room.png',
            link: '/category/doctor/neurosurgery',
            bgLight: 'bg-purple-50',
        },
        {
            id: 18,
            name: 'স্নায়ু রোগ বিশেষজ্ঞ',
            icon: '/doctor/people-activity.png',
            link: '/category/doctor/neurology',
            bgLight: 'bg-indigo-50',
        },
        {
            id: 19,
            name: 'পুষ্টি বিশেষজ্ঞ',
            icon: '/doctor/nutrition-plan.png',
            link: '/category/doctor/nutrition',
            bgLight: 'bg-lime-50',
        },
        {
            id: 20,
            name: 'ক্যান্সার বিশেষজ্ঞ',
            icon: '/doctor/oncologist.png',
            link: '/category/doctor/oncology',
            bgLight: 'bg-pink-50',
        },
        {
            id: 21,
            name: 'অর্থোপেডিক',
            icon: '/doctor/joint.png',
            link: '/category/doctor/orthopedic',
            bgLight: 'bg-teal-50',
        },
        {
            id: 22,
            name: 'ব্যথা বিশেষজ্ঞ',
            icon: '/doctor/spinal.png',
            link: '/category/doctor/pain',
            bgLight: 'bg-red-50',
        },
        {
            id: 23,
            name: 'শিশু রোগ বিশেষজ্ঞ',
            icon: '/doctor/pediatrics.png',
            link: '/category/doctor/pediatric',
            bgLight: 'bg-sky-50',
        },
        {
            id: 24,
            name: 'ফিজিক্যাল মেডিসিন',
            icon: '/doctor/physical.png',
            link: '/category/doctor/physical',
            bgLight: 'bg-cyan-50',
        },
        {
            id: 25,
            name: 'ফিজিওথেরাপিষ্ট',
            icon: '/doctor/physiotherapy.png',
            link: '/category/doctor/physiotherapy',
            bgLight: 'bg-emerald-50',
        },
        {
            id: 26,
            name: 'প্লাস্টিক সার্জারি',
            icon: '/doctor/facial-laser.png',
            link: '/category/doctor/plastic',
            bgLight: 'bg-fuchsia-50',
        },
        {
            id: 27,
            name: 'অ্যাজমা, বক্ষব্যাধি বিশেষজ্ঞ',
            icon: '/doctor/asthma.png',
            link: '/category/doctor/pulmonology',
            bgLight: 'bg-blue-50',
        },
        {
            id: 28,
            name: 'অ্যানেস্থেসিওলজিস্ট',
            icon: '/doctor/anesthesiologist.png',
            link: '/category/doctor/anesthesia',
            bgLight: 'bg-slate-50',
        },
        {
            id: 29,
            name: 'পশু চিকিৎসক',
            icon: '/doctor/puppy.png',
            link: '/category/doctor/veterinary',
            bgLight: 'bg-amber-50',
        },
    ];

    return (
        <section className="py-4  sm:py-6 md:py-8 ">
            <div className=" container mx-auto ">
              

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