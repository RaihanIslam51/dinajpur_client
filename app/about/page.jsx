import React from 'react';
import {
    FaCity,
    FaBullseye,
    FaTrain,
    FaBus,
    FaUserMd,
    FaCamera,
    FaPhone,
    FaHome,
    FaTruck,
    FaBriefcase,
    FaHeart
} from 'react-icons/fa';

const About = () => {
    const features = [
        {
            icon: <FaTrain className="w-8 h-8 text-[#0F3A47]" />,
            title: "ট্রেন সময়সূচী",
            description: "সৈয়দপুর রেলস্টেশনের জন্য রিয়েল-টাইম ট্রেন সময়সূচী এবং টিকেট বুকিং তথ্য।"
        },
        {
            icon: <FaBus className="w-8 h-8 text-[#0F3A47]" />,
            title: "বাস পরিষেবা",
            description: "স্থানীয় এবং আন্তঃনগর বাস রুট, সময় এবং পরিবহন পরিষেবা।"
        },
        {
            icon: <FaUserMd className="w-8 h-8 text-[#0F3A47]" />,
            title: "চিকিৎসা পরিষেবা",
            description: "সৈয়দপুরে ডাক্তার, হাসপাতাল, ফার্মেসি এবং স্বাস্থ্যসেবা সুবিধা খুঁজুন।"
        },
        {
            icon: <FaCamera className="w-8 h-8 text-[#0F3A47]" />,
            title: "পর্যটন স্থান",
            description: "সৈয়দপুরের সুন্দর জায়গা, ঐতিহাসিক স্থান এবং আকর্ষণীয় স্থান আবিষ্কার করুন।"
        },
        {
            icon: <FaPhone className="w-8 h-8 text-[#0F3A47]" />,
            title: "জরুরী যোগাযোগ",
            description: "পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স এবং জরুরী নম্বরে দ্রুত অ্যাক্সেস।"
        },
        {
            icon: <FaHome className="w-8 h-8 text-[#0F3A47]" />,
            title: "বাড়ি/ফ্ল্যাট ভাড়া",
            description: "সৈয়দপুরে ভাড়া সম্পত্তি, অ্যাপার্টমেন্ট এবং আবাসন বিকল্প খুঁজুন।"
        },
        {
            icon: <FaTruck className="w-8 h-8 text-[#0F3A47]" />,
            title: "শিপিং এবং কুরিয়ার",
            description: "কুরিয়ার পরিষেবা, পার্সেল ডেলিভারি এবং লজিস্টিক তথ্য।"
        },
        {
            icon: <FaBriefcase className="w-8 h-8 text-[#0F3A47]" />,
            title: "চাকরির বিজ্ঞপ্তি",
            description: "সর্বশেষ চাকরির সুযোগ, ক্যারিয়ার গাইডেন্স এবং কর্মসংস্থান পরিষেবা।"
        }
    ];

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-50 to-white py-6 px-3 sm:py-12 sm:px-4 lg:px-8">
            <div className="container pt-10 mx-auto ">
                {/* Header */}
                <header className="text-center mb-8 sm:mb-16">
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-4 leading-tight">
                        মিডনাইট <span className="text-[#0F3A47]">সৈয়দপুর</span> সম্পর্কে
                    </h1>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-2">
                        সৈয়দপুরের সবকিছুর জন্য আপনার ব্যাপক ডিজিটাল সঙ্গী
                    </p>
                </header>

                {/* Introduction Section */}
                <section className="mb-8 sm:mb-16">
                    <article className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8 lg:p-12 hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-8">
                            <div className="shrink-0">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center">
                                    <FaCity className="w-8 h-8 sm:w-10 sm:h-10 text-[#0F3A47]" />
                                </div>
                            </div>
                            <div className="flex-1 text-center lg:text-left">
                                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
                                    সৈয়দপুরে স্বাগতম
                                </h2>
                                <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
                                    মিডনাইট সৈয়দপুর বাংলাদেশের একটি প্রাণবন্ত শহর সৈয়দপুরের বাসিন্দা এবং পর্যটকদের সেবা করার জন্য ডিজাইন করা একটি ব্যাপক ডিজিটাল প্ল্যাটফর্ম।
                                    আমাদের লক্ষ্য হলো একটি ব্যবহারকারী-বান্ধব মোবাইল এবং ওয়েব অ্যাপ্লিকেশনের মাধ্যমে প্রয়োজনীয় পরিষেবা, স্থানীয় তথ্য এবং কমিউনিটি রিসোর্সগুলোতে সহজ অ্যাক্সেস প্রদান করা।
                                </p>
                            </div>
                        </div>
                    </article>
                </section>

                {/* Purpose Section */}
                <section className="mb-8 sm:mb-16">
                    <article className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8 lg:p-12 hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 sm:gap-8">
                            <div className="shrink-0">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center">
                                    <FaBullseye className="w-8 h-8 sm:w-10 sm:h-10 text-[#0F3A47]" />
                                </div>
                            </div>
                            <div className="flex-1 text-center lg:text-left">
                                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 sm:mb-6">
                                    আমাদের উদ্দেশ্য
                                </h2>
                                <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-4 sm:mb-6">
                                    আমরা বিশ্বাস করি যে তথ্যের অ্যাক্সেস সহজ এবং তাত্ক্ষণিক হওয়া উচিত। মিডনাইট সৈয়দপুর তৈরি করা হয়েছে ঐতিহ্যগত পরিষেবা এবং আধুনিক ডিজিটাল সুবিধার মধ্যে ব্যবধান পূরণ করার জন্য,
                                    যাতে বাসিন্দারা তাদের দৈনন্দিন জীবন নেভিগেট করা এবং সৈয়দপুরে নতুন সুযোগ আবিষ্কার করা সহজ হয়।
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-gray-600">
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="w-2 h-2 bg-[#0F3A47] rounded-full shrink-0"></div>
                                        <span className="text-sm sm:text-base">কমিউনিটি সদস্যদের সংযোগ করা</span>
                                    </div>
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="w-2 h-2 bg-[#0F3A47] rounded-full shrink-0"></div>
                                        <span className="text-sm sm:text-base">প্রয়োজনীয় পরিষেবা প্রদান করা</span>
                                    </div>
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="w-2 h-2 bg-[#0F3A47] rounded-full shrink-0"></div>
                                        <span className="text-sm sm:text-base">স্থানীয় ব্যবসায় প্রচার করা</span>
                                    </div>
                                    <div className="flex items-center space-x-2 sm:space-x-3">
                                        <div className="w-2 h-2 bg-[#0F3A47] rounded-full shrink-0"></div>
                                        <span className="text-sm sm:text-base">জীবনের মান উন্নত করা</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </section>

                {/* Features Section */}
                <section className="mb-8 sm:mb-16">
                    <div className="text-center mb-6 sm:mb-12">
                        <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-black mb-3 sm:mb-4">
                            আমাদের বৈশিষ্ট্যসমূহ
                        </h2>
                        <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-2">
                            আপনার আঙুলের ডগায় উপলব্ধ সমস্ত পরিষেবা এবং তথ্য আবিষ্কার করুন
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {features.map((feature, index) => (
                            <article
                                key={index}
                                className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group touch-manipulation"
                            >
                                <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
                                    <div className="p-2 sm:p-3 bg-gray-50 rounded-full group-hover:bg-gray-100 transition-colors duration-300">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-semibold text-black group-hover:text-[#0F3A47] transition-colors duration-300 leading-tight">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Closing Section */}
                <section>
                    <article className="bg-[#0F3A47] rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8 lg:p-12 text-white text-center">
                        <div className="flex flex-col items-center space-y-4 sm:space-y-6">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <FaHeart className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                                    সৈয়দপুর থেকে, ভালোবাসার সাথে
                                </h2>
                                <p className="text-sm sm:text-base lg:text-xl opacity-90 leading-relaxed max-w-3xl px-2">
                                    আমরা সৈয়দপুর কমিউনিটির অংশ হতে গর্বিত এবং প্রতিদিন আপনাকে আরও ভালোভাবে সেবা করতে প্রতিশ্রুতিবদ্ধ।
                                    আপনার প্রতিক্রিয়া এবং পরামর্শ আমাদের পরিষেবাগুলো বৃদ্ধি এবং উন্নত করতে সাহায্য করে। একসাথে, চলুন সৈয়দপুরকে একটি স্মার্ট, আরও সংযুক্ত শহর করে তুলি।
                                </p>
                            </div>
                            <div className="pt-2 sm:pt-4">
                                <p className="text-xs sm:text-sm opacity-75">
                                    সৈয়দপুর কমিউনিটি টিম দ্বারা ❤️ দিয়ে তৈরি
                                </p>
                            </div>
                        </div>
                    </article>
                </section>
            </div>
        </div>
    );
};

export default About;