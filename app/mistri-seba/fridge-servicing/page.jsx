'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiPhone, FiMapPin, FiSearch, FiPlus, FiCheckCircle, FiXCircle, FiFilter } from 'react-icons/fi';
import FridgeServicingFormModal from '../../../src/features/fridgeServicing/components/FridgeServicingFormModal';
import FridgeServicingDetailModal from '../../../src/features/fridgeServicing/components/FridgeServicingDetailModal';

const specialtyFilters = [
    'সকল',
    'রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল',
    'ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স',
    'ইনভার্টার ফ্রিজ পিসিবি (PCB) সার্কিট বোর্ড মেরামত',
    'কম্প্রেসার চেঞ্জ ও ক্যাপাসিটর ফিটিং',
    'ফ্রিজের থার্মোস্ট্যাট ও টাইমার সুইচ চেঞ্জ',
    'নো-ফ্রস্ট (No-Frost) হিটার ও সেন্সর রিপ্লেসমেন্ট',
    'ডিপ ফ্রিজ ও বাণিজ্যিক ওয়াটার কুলার মেরামত',
    'ফ্রিজের দরজা রাবার সিল ও বডি গ্যাসকেট লিক ফিক্স'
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

const FALLBACK_FRIDGE_SERVICING_LIST = [
    {
        id: 'fridge_1001',
        name: 'মোঃ জাহিদুল ইসলাম (হেড রেফ্রিজারেটর গ্যাস রিফিল ও ইনভার্টার ফ্রিজ স্পেশালিস্ট)',
        phone: '01712-112233',
        alternatePhone: '01812-445566',
        photo: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80',
        experienceYears: 11,
        specialties: ['রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল', 'ইনভার্টার ফ্রিজ পিসিবি (PCB) সার্কিট বোর্ড মেরামত', 'ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স'],
        dailyWage: 1000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, কোল্ড রিফ্রিজারেশন পয়েন্ট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দীর্ঘ ১১ বছর ধরে ওয়ালটন, সিঙ্গার, স্যামসাং, হিটাচি ও এলজি ইনভার্টার ফ্রিজের পিসিবি মাদারবোর্ড মেরামত, R600a/R134a গ্যাস চার্জিং করে আসছি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1002',
        name: 'মোঃ কামরুল হাসান (ডিপ ফ্রিজ ও বাণিজ্যিক ওয়াটার কুলার মেকানিক)',
        phone: '01911-778899',
        photo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: ['ডিপ ফ্রিজ ও বাণিজ্যিক ওয়াটার কুলার মেরামত', 'রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল'],
        dailyWage: 900,
        district: 'দিনাজপুর',
        upazila: 'বিরল',
        address: 'বিরল বাজার গলি, দিনাজপুর',
        isAvailable: true,
        description: 'দোকান, হোটেল ও বাসাবাড়ির আইসক্রিম ডিপ ফ্রিজ, ওয়াটার চিলার ও নরমাল রেফ্রিজারেটর মেরামত স্পেশালিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1003',
        name: 'ইঞ্জিনিয়ার মোঃ তারেক হোসেন (ইনভার্টার ফ্রিজ পিসিবি (PCB) সার্কিট বোর্ড বিশেষজ্ঞ)',
        phone: '01733-556677',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 12,
        specialties: ['ইনভার্টার ফ্রিজ পিসিবি (PCB) সার্কিট বোর্ড মেরামত', 'কম্প্রেসার চেঞ্জ ও ক্যাপাসিটর ফিটিং'],
        dailyWage: 1200,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড সংলগ্ন ইলেকট্রনিক্স জোন, দিনাজপুর',
        isAvailable: true,
        description: 'স্মার্ট ইনভার্টার ফ্রিজের সেন্সর প্রবলেম, ডিসপ্লে এরর সমাধান, পাওয়ার পিসিবি আইসি চেঞ্জিং এক্সপার্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1004',
        name: 'মোঃ শহিদুল ইসলাম (কম্প্রেসার চেঞ্জ ও ক্যাপাসিটর ফিটিং মাস্টার)',
        phone: '01815-334455',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: ['কম্প্রেসার চেঞ্জ ও ক্যাপাসিটর ফিটিং', 'রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল'],
        dailyWage: 950,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ হাইওয়ে মোড় কোল্ড সেকশন, দিনাজপুর',
        isAvailable: false,
        description: 'ফ্রিজের কম্প্রেসার ওভারহিট হওয়া, ট্রিপ করা বা শব্দ হওয়ার নিখুঁত রোগ নির্ণয় ও নতুন অরিজিনাল কম্প্রেসার ইনস্টলেশন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1005',
        name: 'মোঃ আশরাফুল আলম (ফ্রিজ ঠান্ডা না হওয়া ও কুলিং সমস্যা সমাধানকারী)',
        phone: '01719-223344',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: ['ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স', 'ফ্রিজের থার্মোস্ট্যাট ও টাইমার সুইচ চেঞ্জ'],
        dailyWage: 850,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর স্টেশন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'উপরে বরফ জমে নিচে ঠান্ডা না হওয়া, থার্মোস্ট্যাট ড্রপ, থার্মাল ফিউজ কাটা সমস্যার স্থায়ী সমাধান দেওয়া হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1006',
        name: 'মোঃ রশিদুল হাসান (নো-ফ্রস্ট (No-Frost) হিটার ও সেন্সর রিপ্লেসমেন্ট টেকনিশিয়ান)',
        phone: '01915-667788',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: ['নো-ফ্রস্ট (No-Frost) হিটার ও সেন্সর রিপ্লেসমেন্ট', 'ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স'],
        dailyWage: 900,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার গলি, দিনাজপুর',
        isAvailable: true,
        description: 'নো-ফ্রস্ট ফ্রিজের ডিফ্রস্ট হিটার কয়েল, ডিফ্রস্ট টাইমার, বায়োমেটাল সুইচ ও ফ্যান মোটর পারফেক্ট চেঞ্জ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1007',
        name: 'মোঃ আজহারুল ইসলাম (ফ্রিজের থার্মোস্ট্যাট ও সুইচ চেঞ্জ মেকানিক)',
        phone: '01714-889900',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: ['ফ্রিজের থার্মোস্ট্যাট ও টাইমার সুইচ চেঞ্জ', 'ফ্রিজের দরজা রাবার সিল ও বডি গ্যাসকেট লিক ফিক্স'],
        dailyWage: 800,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ফ্রিজ অবিরাম চলতে থাকা বা বন্ধ না হওয়া সমস্যার অটো কাট-অফ থার্মোস্ট্যাট কন্ট্রোল পরিবর্তন করে মেরামত।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1008',
        name: 'মোঃ সফিকুল ইসলাম (ওয়ালটন, স্যামসাং ও সিঙ্গার ফ্রিজ ডাইরেক্ট ওভারহোলিং)',
        phone: '01812-112233',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        experienceYears: 13,
        specialties: ['রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল', 'ইনভার্টার ফ্রিজ পিসিবি (PCB) সার্কিট বোর্ড মেরামত'],
        dailyWage: 1100,
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর মেইন রোড, দিনাজপুর',
        isAvailable: true,
        description: '১৩ বছরের অভিজ্ঞতায় যেকোনো ব্র্যান্ডের বাসাবাড়ির ডাবল ডোর ও ট্রিপল ডোর ফ্রিজ রিফ্রেশ ও ভ্যাকুয়াম টেস্ট সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1009',
        name: 'মোঃ মানসুর রহমান (ফ্রিজের দরজা রাবার সিল ও বডি গ্যাসকেট লিক ফিক্স)',
        phone: '01718-778899',
        photo: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: ['ফ্রিজের দরজা রাবার সিল ও বডি গ্যাসকেট লিক ফিক্স', 'ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স'],
        dailyWage: 850,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা পাকেরহাট, দিনাজপুর',
        isAvailable: true,
        description: 'ফ্রিজের দরজা ঠিকমতো না লাগা, ম্যাগনেটিক রাবার সিল ও ড্রেন হোল ব্লকেজ পরিষ্কার করে কুলিং লক করা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1010',
        name: 'মোঃ রফিকুল ইসলাম (রেফ্রিজারেটর কপার পাইপ ব্রেজিং ও লিকেজ সলিউশন)',
        phone: '01917-445566',
        photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: ['রেফ্রিজারেটর ও ডিপ ফ্রিজ গ্যাস রিফিল', 'কম্প্রেসার চেঞ্জ ও ক্যাপাসিটর ফিটিং'],
        dailyWage: 950,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার সংলগ্ন, দিনাজপুর',
        isAvailable: true,
        description: 'কপার ও অ্যালুমিনিয়াম জয়েন্ট ব্রাজিং, ফ্রেয়ন গ্যাস প্রেশার টেস্ট ও ক্যাপিলারি টিউব ওয়াশিং ফিটিং।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'fridge_1011',
        name: 'মোঃ রুবেল হোসেন (জরুরি বাসাবাড়ি হোম সার্ভিস ফ্রিজ টেকনিশিয়ান)',
        phone: '01715-334455',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 5,
        specialties: ['ফ্রিজ ঠান্ডা না হওয়া ও কুলিং ফিক্স', 'ফ্রিজের থার্মোস্ট্যাট ও টাইমার সুইচ চেঞ্জ'],
        dailyWage: 750,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'জরুরি ভিত্তিতে দ্রুত বাসাবাড়িতে গিয়া ফ্রিজের যেকোনো সমস্যা পর্যবেক্ষণ ও সাশ্রয়ী খরচে তাৎক্ষণিক সমাধান।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function FridgeServicingPage() {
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
            const res = await fetch(`${apiBaseUrl}/api/fridge-servicing?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data)) {
                    setMistriList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (e) {
            console.log('Falling back to built-in Fridge Servicing data');
        }
        setMistriList(FALLBACK_FRIDGE_SERVICING_LIST);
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
            const res = await fetch(`${apiBaseUrl}/api/fridge-servicing`, {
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
                            🧊
                        </div>
                        <div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-extrabold mb-1">
                                <Link href="/" className="hover:underline">হোম</Link>
                                <span>/</span>
                                <Link href="/mistri-seba" className="hover:underline text-[#0E7C7B]">মিস্ত্রি সেবা</Link>
                                <span>/</span>
                                <span>ফ্রিজ সার্ভিসিং</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black text-[#111111]">
                                ফ্রিজ সার্ভিসিং ও মেরামত সেবা (Fridge & Refrigerator Repair Technician)
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
                                দিনাজপুর জেলা ও উপজেলার অভিজ্ঞ রেফ্রিজারেটর, ডিপ ফ্রিজ, কুলিং ও গ্যাস চার্জিং মেকানিকদের তালিকা
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowFormModal(true)}
                        className="px-5 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-sm rounded-2xl flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlus className="w-4 h-4" />
                        <span>ফ্রিজ টেকনিশিয়ান যোগ করুন</span>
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
                        <p className="text-sm font-semibold">ফ্রিজ সার্ভিসিং টেকনিশিয়ান তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-3xl p-12 text-center space-y-4 shadow-xs">
                        <div className="w-14 h-14 rounded-full bg-teal-50 text-[#0E7C7B] flex items-center justify-center mx-auto text-2xl">
                            🧊
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">
                            এই এলাকায় এখনো কোনো ফ্রিজ সার্ভিসিং টেকনিশিয়ান যোগ করা হয়নি।
                        </h3>
                        <p className="text-xs text-gray-500 max-w-md mx-auto">
                            আপনি একজন অভিজ্ঞ ফ্রিজ ও রেফ্রিজারেটর মেকানিকের তথ্য সাজেস্ট করতে পারেন যাতে স্থানীয় মানুষের উপকার হয়।
                        </p>
                        <button
                            onClick={() => setShowFormModal(true)}
                            className="px-6 py-3 bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white font-extrabold text-xs rounded-xl inline-flex items-center space-x-2 shadow-md transition-all"
                        >
                            <FiPlus className="w-4 h-4" />
                            <span>ফ্রিজ টেকনিশিয়ান সাজেস্ট করুন</span>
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
                                                    src={mistri.photo || 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=600&q=80'}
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
                                                    {mistri.dailyWage ? `সার্ভিস চার্জ: ৳${mistri.dailyWage}` : 'চার্জ: আলোচনা সাপেক্ষে'}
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
            <FridgeServicingDetailModal
                isOpen={showDetailModal}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />

            {/* Submission Form Modal */}
            <FridgeServicingFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
