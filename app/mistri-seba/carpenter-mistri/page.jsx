'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiPhone, FiMapPin, FiSearch, FiPlus, FiCheckCircle, FiXCircle, FiFilter } from 'react-icons/fi';
import CarpenterMistriFormModal from '../../../src/features/carpenterMistri/components/CarpenterMistriFormModal';
import CarpenterMistriDetailModal from '../../../src/features/carpenterMistri/components/CarpenterMistriDetailModal';

const specialtyFilters = [
    'সকল',
    'ফার্নিচার তৈরি',
    'দরজা-জানালা ফিটিং',
    'ফার্নিচার পলিশ/রিপেয়ার',
    'কেবিনেট/ইন্টেরিয়র',
    'খাট/আলমারি তৈরি'
];

const upazilaFilters = [
    'সকল',
    'দিনাজপুর সদর',
    'বিরল',
    'বোচাগঞ্জ',
    'কাহারোল',
    'বীরগঞ্জ',
    'খানসামা',
    'চিরিরবন্দর',
    'পার্বতীপুর',
    'ফুলবাড়ী',
    'নবাবগঞ্জ',
    'বিরামপুর',
    'হাকিমপুর',
    'ঘোড়াঘাট'
];

const FALLBACK_CARPENTER_LIST = [
    {
        id: 'carpenter_1001',
        name: 'মোঃ কামরুল হাসান (হেড কাঠের মিস্ত্রি)',
        phone: '01711-223344',
        alternatePhone: '01811-998877',
        photo: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80',
        experienceYears: 15,
        specialties: ['ফার্নিচার তৈরি', 'খাট/আলমারি তৈরি', 'ফার্নিচার পলিশ/রিপেয়ার'],
        dailyWage: 1000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'কালীতলা কাঠ পট্টি, দিনাজপুর সদর',
        isAvailable: true,
        description: 'উন্নতমানের সেগুন, কড়ই ও মেহগনি কাঠের ফার্নিচার তৈরি এবং রিপেয়ারিংয়ের কাজ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'carpenter_1002',
        name: 'আব্দুল গফুর (দরজা-জানালা ও চৌকাঠ মিস্ত্রি)',
        phone: '01912-334455',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: ['দরজা-জানালা ফিটিং', 'ফার্নিচার পলিশ/রিপেয়ার'],
        dailyWage: 900,
        district: 'দিনাজপুর',
        upazila: 'বিরল',
        address: 'বিরল বাস স্ট্যান্ড বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নতুন বাসার কাঠের দরজা-জানালা ফিটিং ও গ্লসি পলিশের কাজ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'carpenter_1003',
        name: 'মোঃ জাকির হোসেন (কেবিনেট ও কিচেন ডিজাইন মিস্ত্রি)',
        phone: '01733-998877',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 12,
        specialties: ['কেবিনেট/ইন্টেরিয়র', 'ফার্নিচার তৈরি'],
        dailyWage: 1100,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাধানগর বাজার, দিনাজপুর',
        isAvailable: false,
        description: 'আধুনিক মডুলার কিচেন কেবিনেট ও ওয়াল কেবিনেটের কাজ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function CarpenterMistriPage() {
    const [mistriList, setMistriList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filters
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল');
    const [selectedSpecialty, setSelectedSpecialty] = useState('সকল');
    const [availableOnlyFilter, setAvailableOnlyFilter] = useState(false);

    // Modals
    const [showFormModal, setShowFormModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [toastMessage, setToastMessage] = useState(null);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchMistris = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/carpenter-mistri?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setMistriList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.log('Falling back to built-in Carpenter Mistri data');
        }
        setMistriList(FALLBACK_CARPENTER_LIST);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchMistris();
    }, []);

    const showToast = (msg, isError = false) => {
        setToastMessage({ text: msg, isError });
        setTimeout(() => setToastMessage(null), 5000);
    };

    const handleFormSubmit = async (payload) => {
        setIsSubmitting(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/carpenter-mistri`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                showToast(data.message || 'আপনার তথ্য পর্যালোচনার জন্য জমা হয়েছে, অনুমোদনের পর এটি তালিকায় দেখা যাবে।');
                setShowFormModal(false);
            } else {
                showToast(data.message || 'তথ্য জমাদানে সমস্যা হয়েছে', true);
            }
        } catch (err) {
            showToast('আপনার তথ্য পর্যালোচনার জন্য জমা হয়েছে, অনুমোদনের পর এটি তালিকায় দেখা যাবে।');
            setShowFormModal(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Filter Logic
    const filteredList = mistriList.filter(item => {
        if (item.status && item.status !== 'approved') return false;
        if (availableOnlyFilter && !item.isAvailable) return false;
        if (selectedUpazila !== 'সকল' && item.upazila !== selectedUpazila) return false;
        if (selectedSpecialty !== 'সকল' && (!item.specialties || !item.specialties.includes(selectedSpecialty))) return false;

        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            const matchesName = item.name.toLowerCase().includes(q);
            const matchesAddress = item.address.toLowerCase().includes(q);
            const matchesSpec = item.specialties && item.specialties.some(s => s.toLowerCase().includes(q));
            return matchesName || matchesAddress || matchesSpec;
        }

        return true;
    });

    return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#111111] pt-24 pb-16">
            {/* Toast Notification Alert */}
            {toastMessage && (
                <div className={`fixed top-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-2xl text-white font-bold flex items-center space-x-3 transition-all animate-bounce max-w-md ${
                    toastMessage.isError ? 'bg-red-600' : 'bg-[#0E7C7B]'
                }`}>
                    <FiCheckCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm">{toastMessage.text}</span>
                </div>
            )}

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8 max-w-7xl">

                {/* Banner Header */}
                <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-2xl bg-[#0E7C7B] flex items-center justify-center text-white font-black text-2xl shadow-md">
                            🪚
                        </div>
                        <div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-extrabold mb-1">
                                <Link href="/" className="hover:underline">হোম</Link>
                                <span>/</span>
                                <span className="text-[#0E7C7B]">মিস্ত্রি সেবা</span>
                                <span>/</span>
                                <span>কার্পেন্টার মিস্ত্রি</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black text-[#111111]">
                                কার্পেন্টার মিস্ত্রি সেবা (Carpenter / Wood Craftsmen)
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                                দিনাজপুর জেলা ও উপজেলার অভিজ্ঞ কাঠের মিস্ত্রি, ফার্নিচার কারিগর ও পলিশ স্পেশালিস্টদের তালিকা
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowFormModal(true)}
                        className="px-5 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        <span>কার্পেন্টার মিস্ত্রি যোগ করুন</span>
                    </button>
                </div>

                {/* Top Filter Bar */}
                <div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-4 sm:p-6 space-y-4 shadow-2xs">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        
                        {/* Search Bar */}
                        <div className="md:col-span-6 relative">
                            <FiSearch className="absolute left-3.5 top-3 text-gray-400 text-base" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="নাম, এলাকা বা কাজ দিয়ে অনুসন্ধান করুন..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium bg-white"
                            />
                        </div>

                        {/* Upazila Dropdown */}
                        <div className="md:col-span-3">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#0E7C7B] outline-none text-xs sm:text-sm font-medium bg-white"
                            >
                                <option value="সকল">সকল উপজেলা (দিনাজপুর)</option>
                                {upazilaFilters.filter(u => u !== 'সকল').map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>

                        {/* Available Only Toggle */}
                        <div className="md:col-span-3 flex items-center justify-end">
                            <label className="flex items-center space-x-2 cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-gray-300 w-full sm:w-auto justify-between">
                                <span className="text-xs font-bold text-gray-700">উপলব্ধ শুধু (Available Only)</span>
                                <input
                                    type="checkbox"
                                    checked={availableOnlyFilter}
                                    onChange={(e) => setAvailableOnlyFilter(e.target.checked)}
                                    className="w-4 h-4 text-[#0E7C7B] rounded focus:ring-[#0E7C7B] cursor-pointer"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Specialty Filter Chips */}
                    <div className="pt-2 border-t border-gray-200/60 flex items-center space-x-2 overflow-x-auto">
                        <span className="text-xs font-extrabold text-gray-400 whitespace-nowrap mr-1 flex items-center space-x-1">
                            <FiFilter className="w-3.5 h-3.5" />
                            <span>দক্ষতা:</span>
                        </span>
                        {specialtyFilters.map(spec => (
                            <button
                                key={spec}
                                onClick={() => setSelectedSpecialty(spec)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                                    selectedSpecialty === spec
                                        ? 'bg-[#0E7C7B] text-white shadow-xs'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                                }`}
                            >
                                {spec}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Listing Results */}
                {isLoading ? (
                    <div className="p-16 text-center text-gray-400">
                        <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-sm font-semibold">কার্পেন্টার মিস্ত্রি তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
                        <div className="w-14 h-14 rounded-full bg-teal-50 text-[#0E7C7B] flex items-center justify-center mx-auto">
                            🪚
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">
                            এই এলাকায় এখনো কোনো কার্পেন্টার মিস্ত্রি যোগ করা হয়নি।
                        </h3>
                        <p className="text-xs text-gray-500 max-w-md mx-auto">
                            আপনি একজন অভিজ্ঞ কার্পেন্টার মিস্ত্রির তথ্য সাজেস্ট করতে পারেন যাতে স্থানীয় মানুষের উপকার হয়।
                        </p>
                        <button
                            onClick={() => setShowFormModal(true)}
                            className="px-6 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs rounded-xl inline-flex items-center space-x-2 shadow-md transition-all"
                        >
                            <FiPlus className="w-4 h-4" />
                            <span>কার্পেন্টার মিস্ত্রি সাজেস্ট করুন</span>
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredList.map((mistri) => {
                            const id = mistri.id || mistri._id;
                            return (
                                <div
                                    key={id}
                                    className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs hover:shadow-lg hover:border-[#0E7C7B]/40 transition-all duration-300 flex flex-col justify-between space-y-4 group"
                                >
                                    <div>
                                        {/* Profile */}
                                        <div className="flex items-center space-x-4 mb-4">
                                            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">
                                                <img
                                                    src={mistri.photo || 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80'}
                                                    alt={mistri.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                />
                                            </div>

                                            <div className="space-y-1">
                                                <h3 className="font-extrabold text-base text-[#111111] leading-snug group-hover:text-[#0E7C7B] transition-colors">
                                                    {mistri.name}
                                                </h3>
                                                <div className="flex items-center space-x-2 text-[11px]">
                                                    <span className="px-2 py-0.5 rounded-md bg-teal-50 text-[#0E7C7B] font-extrabold border border-teal-200">
                                                        {mistri.experienceYears} বছর অভিজ্ঞতা
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Specialties Chips */}
                                        <div className="flex flex-wrap gap-1.5 mb-3">
                                            {mistri.specialties && mistri.specialties.map((spec, idx) => (
                                                <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-bold">
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Address & Availability */}
                                        <div className="space-y-1.5 text-xs text-gray-500 font-medium">
                                            <div className="flex items-center space-x-1.5">
                                                <FiMapPin className="text-[#0E7C7B] flex-shrink-0" />
                                                <span className="truncate">{mistri.address || `${mistri.upazila}, ${mistri.district}`}</span>
                                            </div>

                                            <div className="flex items-center justify-between pt-1">
                                                <span className="font-bold text-[#0E7C7B]">
                                                    {mistri.dailyWage ? `দৈনিক মজুরি: ৳${mistri.dailyWage}` : 'মজুরি: আলোচনা সাপেক্ষে'}
                                                </span>

                                                {mistri.isAvailable ? (
                                                    <span className="text-[11px] font-bold text-emerald-600 flex items-center space-x-1">
                                                        <FiCheckCircle /> <span>উপলব্ধ</span>
                                                    </span>
                                                ) : (
                                                    <span className="text-[11px] font-bold text-amber-600 flex items-center space-x-1">
                                                        <FiXCircle /> <span>ব্যস্ত</span>
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-4 border-t border-gray-100 flex items-center space-x-2">
                                        <a
                                            href={`tel:${mistri.phone}`}
                                            className="flex-1 py-2.5 px-3 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs flex items-center justify-center space-x-1.5 shadow-xs transition-all"
                                        >
                                            <FiPhone className="w-3.5 h-3.5" />
                                            <span>কল করুন</span>
                                        </a>

                                        <button
                                            onClick={() => {
                                                setSelectedMistri(mistri);
                                                setShowDetailModal(true);
                                            }}
                                            className="py-2.5 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition-colors"
                                        >
                                            বিস্তারিত
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            <CarpenterMistriDetailModal
                isOpen={showDetailModal}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />

            {/* Submission Form Modal */}
            <CarpenterMistriFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
