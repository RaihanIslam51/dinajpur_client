'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiPhone, FiMail, FiMapPin, FiShield, FiLock } from 'react-icons/fi';

const Footer = () => {
    const pathname = usePathname();

    // Hide footer in admin dashboard
    if (pathname && pathname.startsWith('/dashboard')) {
        return null;
    }
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { href: 'https://facebook.com', label: 'Facebook', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
        { href: 'https://twitter.com', label: 'Twitter', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
        { href: 'https://youtube.com', label: 'YouTube', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
    ];

    return (
        <footer className="bg-white text-[#111111] border-t border-[#E5E7EB] mt-auto">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    {/* Column 1: Brand & About */}
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center space-x-3 group">
                            <div className="w-11 h-11 rounded-full bg-[#0E7C7B] flex items-center justify-center text-white font-bold text-2xl transition-transform group-hover:scale-105 shadow-xs">
                                দ
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-extrabold text-[#111111] tracking-tight group-hover:text-[#0E7C7B] transition-colors">
                                    দিনাজপুর
                                </span>
                                <span className="text-xs text-gray-500 font-medium">স্মার্ট সিটি পোর্টাল</span>
                            </div>
                        </Link>

                        <p className="text-sm text-gray-600 leading-relaxed">
                            দিনাজপুর জেলার সর্ববৃহৎ ডিজিটাল নাগরিক সেবা পোর্টাল। জরুরি পরিচিতি, স্বাস্থ্যসেবা, যাতায়াত ও সরাসরি অভিযোগ দাখিলের ডিজিটাল প্ল্যাটফর্ম।
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex items-center space-x-3 pt-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 bg-gray-50 border border-[#E5E7EB] text-gray-600 rounded-xl flex items-center justify-center hover:bg-[#0E7C7B] hover:text-white hover:border-[#0E7C7B] transition-all shadow-2xs"
                                >
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d={social.icon} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links & Admin System Links */}
                    <div>
                        <h3 className="text-base font-extrabold text-[#111111] mb-4 pb-2 border-b-2 border-[#0E7C7B] inline-block">
                            গুরুত্বপূর্ণ সেবা
                        </h3>
                        <ul className="space-y-2.5 text-sm font-semibold text-gray-600">
                            <li>
                                <Link href="/doctors" className="hover:text-[#0E7C7B] transition-colors flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>ডাক্তার ও হাসপাতাল</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/bus-services" className="hover:text-[#0E7C7B] transition-colors flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>বাস ও ট্রেন সময়সূচী</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/police-stations" className="hover:text-[#0E7C7B] transition-colors flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>থানা ও পুলিশ ফাঁড়ি</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/market-rates" className="hover:text-[#0E7C7B] transition-colors flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>নিত্যপ্রয়োজনীয় বাজার দর</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/complaint" className="text-[#0E7C7B] font-bold hover:underline flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#0E7C7B]"></span>
                                    <span>নাগরিক অভিযোগ পোর্টাল</span>
                                </Link>
                            </li>
                        </ul>

                        {/* Professional Admin & User System Links */}
                        <div className="mt-5 pt-3 border-t border-gray-100">
                            <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider block mb-2">
                                পোর্টাল অ্যাকাউন্ট & এডমিন
                            </span>
                            <div className="flex flex-wrap items-center gap-2">
                                <Link
                                    href="/auth/login"
                                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-[#0E7C7B] hover:text-white transition-colors text-xs font-bold"
                                >
                                    <FiLock className="w-3.5 h-3.5 text-gray-500" />
                                    <span>ইউজার লগইন</span>
                                </Link>
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-teal-50 text-[#0E7C7B] hover:bg-[#0E7C7B] hover:text-white transition-colors text-xs font-extrabold border border-[#0E7C7B]/30"
                                >
                                    <FiShield className="w-3.5 h-3.5" />
                                    <span>এডমিন ড্যাশবোর্ড</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: Emergency Helplines */}
                    <div>
                        <h3 className="text-base font-extrabold text-[#111111] mb-4 pb-2 border-b-2 border-[#0E7C7B] inline-block">
                            জরুরি হেল্পলাইন
                        </h3>
                        <div className="space-y-3 text-xs sm:text-sm">
                            <div className="bg-teal-50/70 p-3 rounded-xl border border-[#0E7C7B]/20 flex items-center justify-between">
                                <div>
                                    <span className="font-bold text-[#111111] block">জাতীয় জরুরি সেবা</span>
                                    <span className="text-gray-500 text-xs">পুলিশ, ফায়ার ও এ্যাম্বুলেন্স</span>
                                </div>
                                <a href="tel:999" className="px-3 py-1 rounded-lg bg-[#0E7C7B] text-white font-extrabold text-xs">
                                    ৯৯৯
                                </a>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                                <div>
                                    <span className="font-bold text-[#111111] block">পৌরসভা হেল্পলাইন</span>
                                    <span className="text-gray-500 text-xs">কন্ট্রোল রুম হটলাইন</span>
                                </div>
                                <a href="tel:053163100" className="px-2.5 py-1 rounded-lg bg-gray-200 text-[#111111] font-bold text-xs hover:bg-[#0E7C7B] hover:text-white transition-colors">
                                    ০৫৩১-৬৩১০০
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h3 className="text-base font-extrabold text-[#111111] mb-4 pb-2 border-b-2 border-[#0E7C7B] inline-block">
                            যোগাযোগ ও ঠিকানা
                        </h3>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li className="flex items-start space-x-2.5">
                                <FiMapPin className="w-5 h-5 text-[#0E7C7B] mt-0.5 flex-shrink-0" />
                                <span className="font-medium">জেলা প্রশাসকের কার্যালয় সংলগ্ন, দিনাজপুর সদর, দিনাজপুর</span>
                            </li>
                            <li className="flex items-center space-x-2.5">
                                <FiMail className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <span className="font-medium">softora.info@gmail.com</span>
                            </li>
                            <li className="flex items-center space-x-2.5">
                                <FiPhone className="w-5 h-5 text-[#0E7C7B] flex-shrink-0" />
                                <span className="font-bold text-[#111111]">+৮৮০ ১৯৫৬-৪৮N৭৬১</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright & Policy Bar */}
                <div className="border-t border-[#E5E7EB] pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-500">
                    <p className="text-center md:text-left font-medium">
                        © {currentYear} দিনাজপুর স্মার্ট সিটি পোর্টাল। সর্বস্বত্ব সংরক্ষিত।
                    </p>
                    
                    <div className="flex items-center space-x-4 sm:space-x-6 font-semibold flex-wrap justify-center">
                        <Link href="/privacy" className="hover:text-[#0E7C7B] transition-colors">
                            গোপনীয়তা নীতি
                        </Link>
                        <Link href="/terms" className="hover:text-[#0E7C7B] transition-colors">
                            ব্যবহারের শর্তাবলী
                        </Link>
                        <Link href="/auth/login" className="hover:text-[#0E7C7B] transition-colors flex items-center space-x-1">
                            <FiLock className="w-3.5 h-3.5 text-gray-400" />
                            <span>লগইন</span>
                        </Link>
                        <Link href="/dashboard" className="text-[#0E7C7B] hover:underline font-bold flex items-center space-x-1">
                            <FiShield className="w-3.5 h-3.5" />
                            <span>এডমিন পোর্টাল</span>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
