import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
    FiShoppingBag,
    FiActivity,
    FiTruck,
    FiHome,
    FiBookOpen,
    FiBriefcase,
    FiAlertCircle,
    FiPhoneCall,
    FiGlobe,
    FiCheckCircle,
    FiArrowRight,
    FiMapPin,
    FiShield,
    FiTrendingUp,
    FiZap
} from 'react-icons/fi';

export const metadata: Metadata = {
    title: 'আমাদের সম্পর্কে | দিনাজপুর স্মার্ট সিটি',
    description: 'দিনাজপুর জেলা পরিচিতি এবং দিনাজপুর স্মার্ট সিটি ডিজিটাল সেবা প্ল্যাটফর্মের বিশদ লক্ষ্য ও সুবিধাসমূহ জানুন।',
};

export default function About() {
    // 9 Main Service Pillars with Navigation Links
    const servicePillars = [
        {
            icon: <FiShoppingBag className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'বাজার দর',
            description: 'নিত্যপ্রয়োজনীয় পণ্য ও খাদ্যদ্রব্যের সঠিক ও দৈনিক আপডেটেড বাজারমূল্য।',
            link: '/market-rates'
        },
        {
            icon: <FiActivity className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'স্বাস্থ্যসেবা',
            description: 'হাসপাতাল, বিষয়ভিত্তিক বিশেষজ্ঞ ডাক্তার ও ডায়াগনস্টিক সেন্টারের তালিকা।',
            link: '/doctors'
        },
        {
            icon: <FiTruck className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'পরিবহন সেবা',
            description: 'দিনাজপুর থেকে আন্তঃনগর বাস ও ট্রেনের নিখুঁত সময়সূচী ও হটলাইন।',
            link: '/bus-services'
        },
        {
            icon: <FiHome className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'আবাসন ও প্রপার্টি',
            description: 'বাসা ভাড়া, ফ্ল্যাট বিক্রয় এবং স্থানীয় জমি কেনাবেচার ডিজিটাল নোটিশ।',
            link: '/house-rentals'
        },
        {
            icon: <FiBookOpen className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'শিক্ষা প্রতিষ্ঠান',
            description: 'স্কুল, কলেজ, হাবিপ্রবি বিশ্ববিদ্যালয় এবং অভিজ্ঞ শিক্ষক গাইডলাইন।',
            link: '/teachers'
        },
        {
            icon: <FiBriefcase className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'চাকরি ও ক্যারিয়ার',
            description: 'দিনাজপুর অঞ্চলের সরকারি ও বেসরকারি সাম্প্রতিক চাকরির সার্কুলার।',
            link: '/jobs'
        },
        {
            icon: <FiAlertCircle className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'অভিযোগ ব্যবস্থাপনা',
            description: 'পৌর সমস্যা ও পরিবেশগত অভিযোগ ছবিসহ সরাসরি জমাদানের প্ল্যাটফর্ম।',
            link: '/complaint'
        },
        {
            icon: <FiPhoneCall className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'জরুরি সেবা',
            description: 'পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স ও বিদ্যুৎ অফিসের সরাসরি হটলাইন।',
            link: '/police-stations'
        },
        {
            icon: <FiGlobe className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'স্থানীয় সংবাদ',
            description: 'দিনাজপুর জেলার টাটকা খবর, প্রশাসনিক নোটিশ ও জরুরি ঘোষণা।',
            link: '/local-news'
        }
    ];

    // District Stats Grid Data
    const districtStats = [
        { label: 'প্রতিষ্ঠাকাল', value: '১৭৮৬ খ্রিস্টাব্দ' },
        { label: 'মোট আয়তন', value: '৩,৪৩৭.৯৮ বর্গকিলোমিটার' },
        { label: 'আনুমানিক জনসংখ্যা', value: '৩৩ লক্ষ+ (২০২২ আদমশুমারি)' },
        { label: 'উপজেলার সংখ্যা', value: '১৩ টি উপজেলা' },
        { label: 'পৌরসভা সংখ্যা', value: '৯ টি পৌরসভা' },
        { label: 'প্রশাসনিক বিভাগ', value: 'রংপুর বিভাগ' }
    ];

    // 13 Upazilas of Dinajpur
    const upazilas = [
        'দিনাজপুর সদর', 'বিরল', 'বোচাগঞ্জ', 'কাহারোল', 'বীরগঞ্জ',
        'খানসামা', 'চিরিরবন্দর', 'পার্বতীপুর', 'ফুলবাড়ী', 'নবাবগঞ্জ',
        'বিরামপুর', 'হাকিমপুর', 'ঘোড়াঘাট'
    ];

    // Platform Stats Metrics
    const platformMetrics = [
        { number: '২৬+', label: 'মোট সেবা ক্যাটাগরি' },
        { number: '১৩ টি', label: 'উপজেলা কভারেজ' },
        { number: '২৪/৭', label: 'উন্মুক্ত নাগরিক তথ্য' },
        { number: '১০০%', label: 'ফ্রি ডিজিটাল প্ল্যাটফর্ম' }
    ];

    // Platform Core Values
    const coreValues = [
        {
            icon: <FiShield className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'স্বচ্ছতা ও নির্ভরযোগ্যতা',
            text: 'প্রতিটি তথ্য বিশ্বস্ত উৎস থেকে যাচাই করে প্রকাশ করা হয়।'
        },
        {
            icon: <FiZap className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'দ্রুত সেবা প্রাপ্তি',
            text: 'যে কোনো সময় যে কোনো স্থান থেকে এক ক্লিকে প্রয়োজনীয় নম্বর পান।'
        },
        {
            icon: <FiTrendingUp className="w-6 h-6 text-[#0E7C7B]" />,
            title: 'স্মার্ট ডিজিটাল দিনাজপুর',
            text: 'নাগরিক সেবা ও প্রযুক্তিকে এক সুতোয় বেঁধে উন্নত জীবনযাত্রা গঠন।'
        }
    ];

    return (
        <div className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#0E7C7B] selection:text-white">

            {/* 1. HERO SECTION */}
            <section className="relative min-h-[500px] sm:min-h-[560px] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-slate-900 overflow-hidden">
                {/* Background Image with Dark Gradient Treatment */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1920&q=80"
                        alt="Dinajpur Landmark"
                        className="w-full h-full object-cover object-center opacity-35 scale-105 transform transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/85 to-slate-900/60"></div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                    {/* Small Teal Badge */}
                    <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0E7C7B]/20 border border-[#0E7C7B]/40 text-[#0E7C7B] text-xs sm:text-sm font-extrabold tracking-wide backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-[#0E7C7B] animate-pulse"></span>
                        <span>আমাদের সম্পর্কে (About Us)</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                        দিনাজপুরকে আরও কাছ থেকে জানুন, <br className="hidden sm:inline" />
                        <span className="text-[#0E7C7B]">আরও সহজে সেবা নিন</span>
                    </h1>

                    {/* One-line Subtext */}
                    <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
                        দিনাজপুর জেলার সর্ববৃহৎ নাগরিক ডিজিটাল সেবা পোর্টাল, যা জেলার সকল তথ্য ও জরুরি সমাধান এক ছাদের নিচে পৌঁছে দেয়।
                    </p>
                </div>
            </section>


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 py-16 sm:py-24">

                {/* 2. দিনাজপুর জেলা পরিচিতি (About the District) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Detailed Descriptive Text */}
                    <div className="lg:col-span-7 space-y-5">
                        <div className="inline-block px-3.5 py-1 rounded-md bg-teal-50 text-[#0E7C7B] text-xs font-extrabold border border-teal-200">
                            ঐতিহ্য ও ইতিহাস
                        </div>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111111] leading-tight">
                            দিনাজপুর জেলা পরিচিতি ও গৌরবময় ইতিহাস
                        </h2>

                        <p className="text-base text-gray-700 leading-relaxed">
                            উত্তরাঞ্চলের প্রাচীন ও ঐতিহ্যে সমৃদ্ধ এক অনন্য জনপদ দিনাজপুর। প্রাচীন পোড়ামাটির স্থাপত্যের সেরা নিদর্শন ১৮ শতকের ঐতিহাসিক <strong>কান্তজী জিউ মন্দির</strong>, দিনাজপুরের <strong>রাজবাড়ী</strong>, রামসাগর দিঘি এবং স্বপ্নপুরীর মতো বিশ্বখ্যাত দর্শনীয় স্থানের জন্য এই জেলা সুবিদিত।
                        </p>

                        <p className="text-base text-gray-700 leading-relaxed">
                            কৃষি ও খাদ্য উৎপাদনে দিনাজপুর বাংলাদেশের অন্যতম সমৃদ্ধ জেলা। সুবাসিত <strong>কাটারীভোগ চাল</strong> এবং স্বাদে অতুলনীয় <strong>রসালো লিচুর</strong> সুনাম দেশের গণ্ডি পেরিয়ে আন্তর্জাতিক অঙ্গনেও সমাদৃত। এছাড়া হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (হাবিপ্রবি) এবং দিনাজপুর মেডিকেল কলেজ জেলাটিকে উত্তরাঞ্চলের অন্যতম বৃহৎ শিক্ষা ও চিকিৎসা হাব হিসেবে গড়ে তুলেছে।
                        </p>

                        <p className="text-base text-gray-700 leading-relaxed">
                            ঐতিহ্য বজায় রেখে আধুনিক যুগের সাথে তাল মিলিয়ে এই জেলা এখন ডিজিটাল স্মার্ট যুগে রূপান্তরিত হচ্ছে।
                        </p>

                        <div className="pt-2">
                            <a
                                href="https://bn.wikipedia.org/wiki/%E0%A6%A6%E0%A6%BF%E0%A6%A8%E0%A6%BE%E0%A6%9C%E0%A6%AA%E0%A7%81%E0%A6%B0_%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-2 text-sm font-extrabold text-[#0E7C7B] hover:underline"
                            >
                                <span>জেলা সম্পর্কে বিস্তারিত জানুন (উইকিপিডিয়া)</span>
                                <FiArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Stats Grid Card */}
                    <div className="lg:col-span-5 bg-gray-50/80 p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-xs space-y-4">
                        <h3 className="text-lg font-extrabold text-[#111111] border-b border-gray-200 pb-3 flex items-center justify-between">
                            <span>এক নজরে দিনাজপুর</span>
                            <span className="text-xs font-bold text-[#0E7C7B]">জেলা তথ্যকণিকা</span>
                        </h3>

                        <div className="divide-y divide-gray-200/60">
                            {districtStats.map((stat, idx) => (
                                <div key={idx} className="py-3 flex items-center justify-between text-sm">
                                    <span className="text-gray-600 font-medium">{stat.label}</span>
                                    <span className="font-extrabold text-[#111111]">{stat.value}</span>
                                </div>
                            ))}
                        </div>

                        {/* 13 Upazila Coverage List Pill Grid */}
                        <div className="pt-4 border-t border-gray-200 space-y-2">
                            <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider block">
                                ১৩ টি উপজেলার ডিজিটাল কভারেজ:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                                {upazilas.map((upz, i) => (
                                    <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-700 text-xs font-bold shadow-2xs">
                                        {upz}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* 3. আমাদের লক্ষ্য (Mission Statement) */}
                <section className="bg-teal-50/60 border border-teal-100 rounded-3xl p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0E7C7B] text-white flex items-center justify-center mx-auto shadow-md">
                        <FiCheckCircle className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold text-[#0E7C7B] tracking-wider uppercase block">
                        আমাদের মিশন ও উদ্দেশ্য
                    </span>
                    <p className="text-xl sm:text-2xl text-gray-800 font-light leading-relaxed">
                        দিনাজপুর স্মার্ট সিটি প্ল্যাটফর্মের মূল লক্ষ্য হলো প্রতিটি নাগরিকের কাছে স্থানীয় সেবা ও সরকারি-বেসরকারি তথ্য দ্রুত, স্বচ্ছ ও সহজে পৌঁছে দেওয়া। আমরা আধুনিক ডিজিটাল সুবিধার মাধ্যমে জেলার প্রতিটি মানুষের দৈনন্দিন জীবনকে আরও স্বাচ্ছন্দ্যময় ও প্রযুক্তিবান্ধব করতে প্রতিশ্রুতিবদ্ধ।
                    </p>

                    {/* Core Values Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left">
                        {coreValues.map((val, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-2xl border border-teal-100 shadow-2xs space-y-1">
                                <div className="p-2 bg-teal-50 w-fit rounded-lg mb-2">
                                    {val.icon}
                                </div>
                                <h4 className="text-sm font-bold text-[#111111]">{val.title}</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">{val.text}</p>
                            </div>
                        ))}
                    </div>
                </section>


                {/* 4. আমরা কী কী সেবা দিই (What the platform offers) */}
                <section className="space-y-8">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <span className="text-xs font-extrabold text-[#0E7C7B] uppercase tracking-wider">প্ল্যাটফর্মের সেবাসমূহ</span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111111]">
                            আমরা কী কী সেবা দিই
                        </h2>
                        <p className="text-base text-gray-600">
                            দিনাজপুর সিটি পোর্টালে উপলব্ধ প্রধান ৯টি নাগরিক সেবা ও সুবিধার সংক্ষেপ।
                        </p>
                    </div>

                    {/* Service Category Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                        {servicePillars.map((pillar, index) => (
                            <Link
                                key={index}
                                href={pillar.link}
                                className="bg-white p-6 rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-lg hover:border-[#0E7C7B]/40 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="p-3 bg-teal-50 rounded-xl border border-teal-100 group-hover:bg-[#0E7C7B] group-hover:text-white transition-colors">
                                        {pillar.icon}
                                    </div>
                                    <span className="text-xs font-bold text-[#0E7C7B] opacity-0 group-hover:opacity-100 transition-opacity">
                                        প্রবেশ করুন →
                                    </span>
                                </div>

                                <div className="space-y-1.5">
                                    <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0E7C7B] transition-colors">
                                        {pillar.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        {pillar.description}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>


                {/* 5. কীভাবে কাজ করে (How it works - 3-step strip) */}
                <section className="bg-gray-50/70 border border-gray-200/80 rounded-3xl p-8 sm:p-12 space-y-8">
                    <div className="text-center max-w-xl mx-auto space-y-1">
                        <span className="text-xs font-extrabold text-[#0E7C7B] uppercase tracking-wider">সহজ ৩ টি ধাপ</span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">কীভাবে কাজ করে</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center space-y-3 relative z-10">
                            <div className="w-14 h-14 rounded-full bg-[#0E7C7B] text-white font-extrabold text-xl flex items-center justify-center shadow-md ring-4 ring-teal-100">
                                ১
                            </div>
                            <h3 className="text-lg font-bold text-[#111111]">সেবা খুঁজুন</h3>
                            <p className="text-xs sm:text-sm text-gray-600 max-w-xs leading-relaxed">
                                আপনার প্রয়োজনীয় ক্যাটাগরি বা বিষয় নির্বাচন করে তথ্য ব্রাউজ করুন।
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center space-y-3 relative z-10">
                            <div className="w-14 h-14 rounded-full bg-[#0E7C7B] text-white font-extrabold text-xl flex items-center justify-center shadow-md ring-4 ring-teal-100">
                                ২
                            </div>
                            <h3 className="text-lg font-bold text-[#111111]">বিস্তারিত দেখুন</h3>
                            <p className="text-xs sm:text-sm text-gray-600 max-w-xs leading-relaxed">
                                যোগাযোগের ফোন নম্বর, সময়সূচী ও নিয়মাবলী সঠিকভাবে যাচাই করুন।
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center space-y-3 relative z-10">
                            <div className="w-14 h-14 rounded-full bg-[#0E7C7B] text-white font-extrabold text-xl flex items-center justify-center shadow-md ring-4 ring-teal-100">
                                ৩
                            </div>
                            <h3 className="text-lg font-bold text-[#111111]">যোগাযোগ ও সমাধান</h3>
                            <p className="text-xs sm:text-sm text-gray-600 max-w-xs leading-relaxed">
                                সরাসরি কল করে সেবা নিন অথবা নির্দিষ্ট সমস্যা সমাধানে অভিযোগ পাঠান।
                            </p>
                        </div>
                    </div>
                </section>


                {/* 6. পরিসংখ্যান (Platform Stats) */}
                <section className="bg-[#0E7C7B] text-white rounded-3xl p-8 sm:p-12 shadow-lg">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {platformMetrics.map((metric, idx) => (
                            <div key={idx} className="space-y-1">
                                <span className="text-3xl sm:text-4xl lg:text-5xl font-black block tracking-tight">
                                    {metric.number}
                                </span>
                                <span className="text-xs sm:text-sm text-teal-100 font-bold">
                                    {metric.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>


                {/* 7. যোগাযোগ / CTA Closing Section */}
                <section className="text-center space-y-6 pt-4 bg-gray-50/50 p-8 sm:p-12 rounded-3xl border border-gray-200/80">
                    <div className="max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
                            আজই আপনার প্রয়োজনীয় সেবা খুঁজে নিন
                        </h2>
                        <p className="text-base text-gray-600">
                            দিনাজপুর শহর ও ১৩টি উপজেলার সার্বিক নাগরিক সেবা পেতে আমাদের ডিজিটাল পোর্টাল ব্যবহার করুন।
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/"
                            className="px-7 py-3.5 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
                        >
                            সেবাসমূহ দেখুন
                        </Link>
                        <Link
                            href="/complaint"
                            className="px-7 py-3.5 rounded-xl bg-white border-2 border-[#0E7C7B] text-[#0E7C7B] hover:bg-teal-50 font-extrabold text-sm sm:text-base transition-all"
                        >
                            অভিযোগ পাঠান / যোগাযোগ
                        </Link>
                    </div>
                </section>

            </div>
        </div>
    );
}
