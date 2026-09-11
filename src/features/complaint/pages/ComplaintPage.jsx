'use client';
import React, { useState, useEffect } from 'react';
import ComplaintCard from '../components/ComplaintCard';
import ComplaintFormModal from '../components/ComplaintFormModal';
import { FiPlus, FiSearch, FiShield, FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi';

const ComplaintPage = () => {
    const [complaints, setComplaints] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('সকল');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const categories = [
        'সকল',
        'দুর্নীতি / ঘুষ',
        'চাঁদাবাজি',
        'মাদক',
        'সাধারণ'
    ];

    const fetchComplaints = async () => {
        setIsLoading(true);
        try {
            let url = 'http://localhost:5000/api/complaints';
            const params = new URLSearchParams();
            if (selectedCategory && selectedCategory !== 'সকল') {
                params.append('category', selectedCategory);
            }
            if (searchQuery.trim()) {
                params.append('search', searchQuery.trim());
            }
            if (params.toString()) {
                url += `?${params.toString()}`;
            }

            const res = await fetch(url);
            const data = await res.json();
            if (data.success && Array.isArray(data.data)) {
                setComplaints(data.data);
            }
        } catch (err) {
            console.error('Error fetching complaints:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, [selectedCategory, searchQuery]);

    const handleFormSuccess = () => {
        fetchComplaints();
    };

    return (
        <div className="min-h-screen bg-white text-[#111111] pb-16">
            {/* HERO BANNER SECTION */}
            <div className="container mx-auto">
                <div className="relative bg-gradient-to-br from-[#0E7C7B] via-[#0b6362] to-[#074b4a] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 shadow-md overflow-hidden rounded-3xl mt-4">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    
                    <div className="relative max-w-4xl mx-auto text-center space-y-4">
                        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-bold text-teal-100 mb-2">
                            <FiShield className="w-4 h-4 text-teal-200" />
                            <span>১০০% নিরাপদ ও নাম গোপন রাখার ব্যবস্থা</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                            অভিযোগ করুন
                        </h1>

                        <p className="text-base sm:text-xl text-teal-100 font-medium max-w-2xl mx-auto leading-relaxed">
                            আপনার অভিযোগ সরাসরি সংশ্লিষ্ট কর্তৃপক্ষের কাছে পাঠানো হবে।
                        </p>

                        {/* Trust Indicators */}
                        <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-center text-xs sm:text-sm">
                            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center">
                                <FiShield className="w-5 h-5 text-teal-200 mb-1" />
                                <span className="font-bold">সম্পূর্ণ গোপনীয়তা</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center">
                                <FiClock className="w-5 h-5 text-teal-200 mb-1" />
                                <span className="font-bold">দ্রুত পর্যবেক্ষণ</span>
                            </div>
                            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-xs p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center">
                                <FiCheckCircle className="w-5 h-5 text-teal-200 mb-1" />
                                <span className="font-bold">অনলাইন সমাধান</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                {/* CONTROLS HEADER & NEW COMPLAINT BUTTON */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50 p-4 sm:p-6 rounded-2xl border border-[#E5E7EB] mb-8">
                    <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] flex items-center space-x-2">
                            <FiFileText className="w-6 h-6 text-[#0E7C7B]" />
                            <span>নাগরিক অভিযোগসমূহ</span>
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                            দিনাজপুর পৌরসভার নাগরিক জমা দেওয়া অভিযোগের তালিকা ও আপডেট।
                        </p>
                    </div>

                    {/* Add Complaint Trigger Button */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="group flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#0E7C7B] text-white text-base font-extrabold shadow-md hover:bg-[#0b6362] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        <svg className="w-5 h-5 flex-shrink-0 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                        </svg>
                        <span>নতুন অভিযোগ জমা দিন</span>
                    </button>
                </div>

                {/* SEARCH & CATEGORY FILTERS */}
                <div className="space-y-4 mb-8">
                    {/* Search Bar */}
                    <div className="relative max-w-md">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="অভিযোগের বিষয় বা এলাকা লিখে খুঁজুন..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#E5E7EB] focus:ring-2 focus:ring-[#0E7C7B] focus:border-transparent text-sm bg-white shadow-xs"
                        />
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
                        {categories.map((cat, index) => {
                            const isSelected = selectedCategory === cat;
                            return (
                                <button
                                    key={index}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors border ${
                                        isSelected
                                            ? 'bg-[#0E7C7B] text-white border-[#0E7C7B] shadow-xs'
                                            : 'bg-white text-gray-700 border-gray-200 hover:border-[#0E7C7B] hover:text-[#0E7C7B]'
                                    }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* COMPLAINTS GRID LIST */}
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map(n => (
                            <div key={n} className="bg-gray-50 h-48 rounded-2xl animate-pulse border border-gray-200"></div>
                        ))}
                    </div>
                ) : complaints.length === 0 ? (
                    <div className="text-center py-16 px-4 bg-gray-50 rounded-2xl border border-[#E5E7EB]">
                        <FiFileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-[#111111]">কোন অভিযোগ পাওয়া যায়নি</h3>
                        <p className="text-sm text-gray-500 mt-1">আপনার কাঙ্ক্ষিত ফিল্টারে কোনো রেকর্ড নেই।</p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="mt-4 inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-[#0E7C7B] text-white font-bold text-sm shadow-xs"
                        >
                            <FiPlus className="w-4 h-4" />
                            <span>প্রথম অভিযোগটি জমা দিন</span>
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {complaints.map(item => (
                            <ComplaintCard key={item.id || item._id} complaint={item} />
                        ))}
                    </div>
                )}
            </div>

            {/* COMPLAINT SUBMISSION MODAL */}
            <ComplaintFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={handleFormSuccess}
            />
        </div>
    );
};

export default ComplaintPage;
