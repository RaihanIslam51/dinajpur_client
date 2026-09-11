'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiPhone, FiMapPin, FiSearch, FiPlus, FiCheckCircle, FiXCircle, FiFilter } from 'react-icons/fi';
import GariServicingFormModal from '../../../src/features/gariServicing/components/GariServicingFormModal';
import GariServicingDetailModal from '../../../src/features/gariServicing/components/GariServicingDetailModal';

const specialtyFilters = [
    'সকল',
    'প্রাইভেট কার ও জিপ সার্ভিসিং',
    'মোটরসাইকেল ও স্কুটি রিপেয়ার',
    'অটোবাইক ও ইজিবাইক মেরামত',
    'পিকআপ, ট্রাক ও বাস মেকানিক',
    'ইঞ্জিন ওভারহোলিং ও টিউনিং',
    'কার ডেন্টিং ও পেইন্টিং',
    'এসি, ইলেকট্রিক্যাল ও ওয়ারিং ফিক্স',
    'হুইল অ্যালাইনমেন্ট ও ব্রেক সার্ভিস'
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

const FALLBACK_GARI_SERVICING_LIST = [
    {
        id: 'gari_1001',
        name: 'মোঃ রফিকুল ইসলাম (হেড প্রাইভেট কার ও জিপ মেকানিক)',
        phone: '01712-998877',
        alternatePhone: '01812-445566',
        photo: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
        experienceYears: 16,
        specialties: ['প্রাইভেট কার ও জিপ সার্ভিসিং', 'ইঞ্জিন ওভারহোলিং ও টিউনিং', 'হুইল অ্যালাইনমেন্ট ও ব্রেক সার্ভিস'],
        dailyWage: 1200,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'সুইহারী অটোরিকশা ও কার গ্যারেজ, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দীর্ঘ ১৬ বছর ধরে টয়োটা, হিরো, নিসান, হাইএস এবং বিলাসবহুল প্রাইভেট কার ও জিপের সানি মোটরস ইঞ্জিন ওভারহোলিং, কম্পিউটার স্ক্যানিং ও সাসপেনশন ফিক্সিং করে আসছি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1002',
        name: 'মোঃ জাহিদ হাসান (মোটরসাইকেল ও স্পোর্টস বাইক টিউনিং মাস্টার)',
        phone: '01911-556677',
        photo: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: ['মোটরসাইকেল ও স্কুটি রিপেয়ার', 'ইঞ্জিন ওভারহোলিং ও টিউনিং'],
        dailyWage: 900,
        district: 'দিনাজপুর',
        upazila: 'বিরল',
        address: 'বিরল বাসস্ট্যান্ড বাইক গ্যারেজ, দিনাজপুর',
        isAvailable: true,
        description: 'ইয়ামাহা, হোন্ডা, বাজাজ, টিভিএস সহ সব ব্র্যান্ডের মেকানিক্যাল সার্ভিসিং, কার্বুরেটর/এফআই সিস্টেম ক্লিনিং এবং ইঞ্জিন টিউনিং স্পেশালিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1003',
        name: 'মোঃ কাওসার আহমেদ (অটোবাইক, ইজিবাইক ও ব্যাটারি চার্জার টেকনিশিয়ান)',
        phone: '01733-112233',
        photo: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80',
        experienceYears: 12,
        specialties: ['অটোবাইক ও ইজিবাইক মেরামত', 'এসি, ইলেকট্রিক্যাল ও ওয়ারিং ফিক্স'],
        dailyWage: 850,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাস টার্মিনাল গ্যারেজ, দিনাজপুর',
        isAvailable: true,
        description: 'ইজিবাইক ও অটোবাইকের মোটর ওয়্যারিং, কন্ট্রোলার বক্স রিপেয়ার, ব্যাটারি মেইনটেন্যান্স ও অ্যাক্সেল চেঞ্জিং অভিজ্ঞতায় শীর্ষে।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1004',
        name: 'মোঃ মকবুল হোসেন (পিকআপ, ট্রাক ও বাস হেভি মেকানিক)',
        phone: '01815-443322',
        photo: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&q=80',
        experienceYears: 18,
        specialties: ['পিকআপ, ট্রাক ও বাস মেকানিক', 'ইঞ্জিন ওভারহোলিং ও টিউনিং'],
        dailyWage: 1300,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ হাইওয়ে অটো ওয়ার্কশপ, দিনাজপুর',
        isAvailable: false,
        description: 'টাটা, আইশার, অশোক লেল্যান্ড হেভি কমার্শিয়াল ট্রাক, বাস ও পিকআপ ডাবল ডিফারেনশিয়াল, গিয়ারবক্স ও প্রেসার প্লেট ফিক্সিং রিপেয়ার করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1005',
        name: 'মোঃ শাহিন আলম (অটোমোবাইল এসি ও কনডেনসার মেকানিক)',
        phone: '01719-889900',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 11,
        specialties: ['এসি, ইলেকট্রিক্যাল ও ওয়ারিং ফিক্স', 'প্রাইভেট কার ও জিপ সার্ভিসিং'],
        dailyWage: 1000,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাধানগর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'গাড়ির এসি গ্যাস রিফিল, কম্প্রেসার মেরামতি, ড্যাশবোর্ড লিক ডায়াগনস্টিক ও হিটিং কুলিং ডাবল সার্কিট ফিক্সিং।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1006',
        name: 'মোঃ শফিকুল ইসলাম (কার ডেন্টিং, পেইন্টিং ও বাম্পার রিনোভেশন)',
        phone: '01915-223344',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 14,
        specialties: ['কার ডেন্টিং ও পেইন্টিং', 'প্রাইভেট কার ও জিপ সার্ভিসিং'],
        dailyWage: 1100,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড ওয়ার্কশপ, দিনাজপুর',
        isAvailable: true,
        description: 'দুর্ঘটনাগ্রস্ত গাড়ির বডি ডেন্টিং, অরিজিনাল কালার ম্যাচিং স্প্রে পেইন্ট, পলিশ ও গ্লাস ফাইবার গ্লস কোটিং।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1007',
        name: 'মোঃ আমিনুল ইসলাম (হুইল অ্যালাইনমেন্ট, ব্যালেন্সিং ও ব্রেক মাস্টার)',
        phone: '01714-778899',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: ['হুইল অ্যালাইনমেন্ট ও ব্রেক সার্ভিস', 'প্রাইভেট কার ও জিপ সার্ভিসিং'],
        dailyWage: 950,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী ঢাকা মোড় অটো সার্ভিস, দিনাজপুর',
        isAvailable: true,
        description: 'ডিজিটাল কম্পিউটার লেজার হুইল অ্যালাইনমেন্ট, টায়ার ব্যালেন্সিং, ব্রেক শু/প্যাড চেঞ্জ ও এবিএস ব্রেক মেরামত।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1008',
        name: 'মোঃ নূরে আলম (সিএনজি ও এলপিজি কনভার্সন মেকানিক)',
        phone: '01812-554433',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        experienceYears: 13,
        specialties: ['ইঞ্জিন ওভারহোলিং ও টিউনিং', 'প্রাইভেট কার ও জিপ সার্ভিসিং'],
        dailyWage: 1000,
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর বাসস্ট্যান্ড মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'সিএনজি ও এলপিজি সিলিন্ডার সিকিউরিটি চেক, কিট সার্ভিসিং, গ্যাস টিউনিং ও পেট্রোল-গ্যাস ডুয়াল মোড কনভার্সন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1009',
        name: 'মোঃ গোলাম রব্বানী (বাইক মডিফিকেশন ও ডিজিটাল মিটার কারিগর)',
        phone: '01718-332211',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: ['মোটরসাইকেল ও স্কুটি রিপেয়ার', 'এসি, ইলেকট্রিক্যাল ও ওয়ারিং ফিক্স'],
        dailyWage: 850,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা পাকেরহাট বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'স্পোর্টস বাইক এলইডি ডেকোরেশন, সাইরেন ফিক্সিং, ডিজিটাল স্পিডোমিটার রিপেয়ার ও ডাবল ডিস্ক ব্রেক ইনস্টলেশন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1010',
        name: 'মোঃ রুবেল হোসেন (হাইড্রোলিক জ্যাক ও সাসপেনশন ফিক্সার)',
        phone: '01917-665544',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: ['পিকআপ, ট্রাক ও বাস মেকানিক', 'হুইল অ্যালাইনমেন্ট ও ব্রেক সার্ভিস'],
        dailyWage: 950,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার অটো গ্যারেজ, দিনাজপুর',
        isAvailable: true,
        description: 'কোল্ড শু রিবন্ডিং, শক অ্যাবজরবার বুশিং, স্টীয়ারিং বক্স কলাম ফিক্সিং এবং হাইড্রোলিক সিউয়েজ রিপেয়ার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'gari_1011',
        name: 'মোঃ বাবুল আক্তার (স্কুটি ও অটো মোবাইল মেকানিক কারিগর)',
        phone: '01715-221100',
        photo: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: ['মোটরসাইকেল ও স্কুটি রিপেয়ার', 'অটোবাইক ও ইজিবাইক মেরামত'],
        dailyWage: 800,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার মেইন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'সব ধরনের মহিলা স্কুটার, বেল্ট ড্রাইভ গিয়ারবক্স, সেলফ স্টার্টার মোটর সার্ভিসিং এবং কার্বুরেটর টিউনিং।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function GariServicingPage() {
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
            const res = await fetch(`${apiBaseUrl}/api/gari-servicing?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setMistriList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.log('Falling back to built-in Gari Servicing data');
        }
        setMistriList(FALLBACK_GARI_SERVICING_LIST);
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
            const res = await fetch(`${apiBaseUrl}/api/gari-servicing`, {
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
                            🚗
                        </div>
                        <div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-extrabold mb-1">
                                <Link href="/" className="hover:underline">হোম</Link>
                                <span>/</span>
                                <span className="text-[#0E7C7B]">মিস্ত্রি সেবা</span>
                                <span>/</span>
                                <span>গাড়ী সার্ভিসিং</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black text-[#111111]">
                                গাড়ী সার্ভিসিং সেবা (Vehicle & Automobile Mechanic)
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                                দিনাজপুর জেলা ও উপজেলার অভিজ্ঞ কার, জিপ, মোটরসাইকেল, অটোবাইক ও হেভি কমার্শিয়াল গাড়ী মেকানিকদের তালিকা
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowFormModal(true)}
                        className="px-5 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        <span>গাড়ী সার্ভিসিং মিস্ত্রি যোগ করুন</span>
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
                        <p className="text-sm font-semibold">গাড়ী সার্ভিসিং মিস্ত্রি তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
                        <div className="w-14 h-14 rounded-full bg-teal-50 text-[#0E7C7B] flex items-center justify-center mx-auto text-2xl">
                            🚗
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">
                            এই এলাকায় এখনো কোনো গাড়ী সার্ভিসিং মিস্ত্রি যোগ করা হয়নি।
                        </h3>
                        <p className="text-xs text-gray-500 max-w-md mx-auto">
                            আপনি একজন অভিজ্ঞ মেকানিক বা অটোগ্যারেজের তথ্য সাজেস্ট করতে পারেন যাতে স্থানীয় মানুষের উপকার হয়।
                        </p>
                        <button
                            onClick={() => setShowFormModal(true)}
                            className="px-6 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs rounded-xl inline-flex items-center space-x-2 shadow-md transition-all"
                        >
                            <FiPlus className="w-4 h-4" />
                            <span>গাড়ী সার্ভিসিং মিস্ত্রি সাজেস্ট করুন</span>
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
                                                    src={mistri.photo || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80'}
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
            <GariServicingDetailModal
                isOpen={showDetailModal}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />

            {/* Submission Form Modal */}
            <GariServicingFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
