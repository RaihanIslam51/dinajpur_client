'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity, FiHeart
} from 'react-icons/fi';
import BehaviorHypertensionFormModal from '../../../src/features/behaviorHypertension/components/BehaviorHypertensionFormModal';
import BehaviorHypertensionDetailModal from '../../../src/features/behaviorHypertension/components/BehaviorHypertensionDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const BEHAVIOR_CATEGORIES = [
    'সকল সেবা',
    'মনোরোগ, আচরণ ও উচ্চ রক্তচাপ বিশেষজ্ঞ',
    'উচ্চ রক্তচাপ ও সাইকো-কার্ডিও কেয়ার',
    'মানসিক বিষণ্ণতা, এনজাইটি ও ফোবিয়া কাউন্সিলিং',
    'আচরণগত পরিবর্তন সাইকোথেরাপি (CBT)',
    'কিশোর ও নারীদের মানসিক স্বাস্থ্য পরামর্শ'
];

const FALLBACK_DOCTOR_DATA = [
    {
        id: 'bh_1001',
        name: 'ড. মো: আনিসুর রহমান (অধ্যাপক ও মনোরোগ বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS (Psychiatry), MD (Psychiatry)',
        hospitalAffiliation: 'মনোরোগ বিদ্যা বিভাগ, এম আব্দুর রহিম মেডিকেল কলেজ ও হাসপাতাল, দিনাজপুর',
        phone: '01711-223344',
        alternatePhone: '01711-223345',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মনোরোগ, আচরণ ও উচ্চ রক্তচাপ বিশেষজ্ঞ',
        experienceYears: 20,
        specialties: [
            'উচ্চ রক্তচাপজনিত মানসিক উৎকণ্ঠা ও স্ট্রোক পরবর্তী রিহ্যাব',
            'কোগনিটিভ বিহেভিওরাল থেরাপি (CBT)',
            'ডিপ্রেশন, বাইপোলার ও প্যানিক অ্যাটাক ম্যানেজমেন্ট'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পপুলার ডায়াগনস্টিক সেন্টার, জেল রোড, বালুবাড়ী, দিনাজপুর সদর',
        isAvailable: true,
        description: '২০ বছরের অভিজ্ঞ জ্যেষ্ঠ মনোরোগ ও আচরণ বিশেষজ্ঞ। রক্তচাপজনিত উদ্বিগ্নতা ও মানসিক ভারসাম্য পুনরুদ্ধারে বিশ্বস্ত ঠিকানা।',
        status: 'approved'
    },
    {
        id: 'bh_1002',
        name: 'ড. মোসাম্মাত তানিয়া শারমিন (মনোরোগ ও আচরণ বিশেষজ্ঞ)',
        degrees: 'MBBS, DPM, MCPS (Psychiatry)',
        hospitalAffiliation: 'সহকারী অধ্যাপক, এম আব্দুর রহিম মেডিকেল কলেজ, দিনাজপুর',
        phone: '01712-334455',
        alternatePhone: '01712-334456',
        photo: 'https://images.unsplash.com/photo-1594824813566-88855ce78905?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিশোর ও নারীদের মানসিক স্বাস্থ্য পরামর্শ',
        experienceYears: 14,
        specialties: [
            'নারীদের গর্ভকালীন ও প্রসব পরবর্তী বিষণ্ণতা ও উচ্চ রক্তচাপ',
            'অহেতুক ভয়, সিজোফ্রেনিয়া ও সাইকোসিস কেয়ার',
            'ডিজিটাল আসক্তি ও আচরণগত কাউন্সেলিং'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৯:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিনোভা ডায়াগনস্টিক সেন্টার, কেবি রোড, সুইহারী, দিনাজপুর সদর',
        isAvailable: true,
        description: 'কিশোর-কিশোরী ও নারীদের আচরণগত জটিলতা ও প্রেসার নিয়ন্ত্রণে অভিজ্ঞ মহিলা বিশেষজ্ঞ।',
        status: 'approved'
    },
    {
        id: 'bh_1003',
        name: 'ড. মো: রাজিবুল হাসান (মেডিসিন ও কার্ডিও-বিহেভিওর স্পেশালিস্ট)',
        degrees: 'MBBS, BCS (Health), MD (Internal Medicine)',
        hospitalAffiliation: 'কনসালটেন্ট, ২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতাল, দিনাজপুর',
        phone: '01713-445566',
        alternatePhone: '01713-445567',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'উচ্চ রক্তচাপ ও সাইকো-কার্ডিও কেয়ার',
        experienceYears: 12,
        specialties: [
            'দীর্ঘমেয়াদী হাইপারটেনশন ও রক্তচাপ ওঠানামা নিয়ন্ত্রণ',
            'হৃদরোগ ঝুঁকিতে মানসিক স্বাস্থ্যের ভূমিকা বিশ্লেষণ',
            'মেডিসিন কম্বিনেশন ও প্রেশার চার্টিং'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ ডিজিটাল ল্যাব ও চেম্বার, নতুন বাসস্ট্যান্ড মোড়, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'উচ্চ রক্তচাপ নিয়ন্ত্রণ ও মেডিসিন চিকিৎসায় বীরগঞ্জের জনপ্রিয় কনসালটেন্ট।',
        status: 'approved'
    },
    {
        id: 'bh_1004',
        name: 'ড. মো: মাহফুজুর রহমান (নিউরো-সাইকিয়াট্রিস্ট)',
        degrees: 'MBBS, MD (Psychiatry), Fellow (Neuro-psychiatry)',
        hospitalAffiliation: 'দিনাজপুর ডায়াবেটিক ও জেনারেল হাসপাতাল',
        phone: '01714-556677',
        alternatePhone: '01714-556678',
        photo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
        serviceType: 'আচরণগত পরিবর্তন সাইকোথেরাপি (CBT)',
        experienceYears: 15,
        specialties: [
            'বার্ধক্যজনিত আচরণগত মেজাজ পরিবর্তন',
            'হাইপারটেনসিভ এনসেফালোপ্যাথি প্রতিরোধ',
            'স্মৃতিশক্তি দুর্বলতা ও পারকিনসন্স কাউন্সেলিং'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল ক্লিনিক, রেলওয়ে মোড়, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'প্রবীণদের মানসিক স্বাস্থ্য ও বিহেভিওরাল নিউরোলজিতে পারদর্শী অভিজ্ঞ চিকিৎসক।',
        status: 'approved'
    },
    {
        id: 'bh_1005',
        name: 'ফুলবাড়ী হাইপারটেনশন ও সাইকো-কেয়ার সেন্টার',
        degrees: 'প্রফেশনাল সাইকোলজিস্ট ও কার্ডিও-মেডিসিন বিশেষজ্ঞ দল',
        hospitalAffiliation: 'ফুলবাড়ী উপজেলা স্বাস্থ্য কমপ্লেক্স উইং',
        phone: '01715-667788',
        alternatePhone: '01715-667789',
        photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
        serviceType: 'উচ্চ রক্তচাপ ও সাইকো-কার্ডিও কেয়ার',
        experienceYears: 10,
        specialties: [
            '২৪ ঘণ্টা অ্যাম্বুলেটরি রক্তচাপ রেকর্ড (ABPM)',
            'মানসিক চাপ কমানোর মেডিটেশন গাইড',
            'অতিরিক্ত রাগ ও অধৈর্য্য আচরণ সংশোধন'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - সন্ধ্যা ৭:৩০ (খোলা প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী সাইকো-কার্ডিও ক্লিনিক, মেডিকেল রোড, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে ব্লাড প্রেশার চেক ও মানসিক প্রশান্তি সেশনের বিশেষায়িত কেন্দ্র।',
        status: 'approved'
    },
    {
        id: 'bh_1006',
        name: 'ড. মো: কামরুল হাসান (লাইফস্টাইল ও বিহেভিওরাল মেডিসিন)',
        degrees: 'MBBS, MPH, PGD in Mental Health',
        hospitalAffiliation: 'বোচাগঞ্জ উপজেলা স্বাস্থ্য কেন্দ্র',
        phone: '01716-778899',
        alternatePhone: '01716-778800',
        photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মানসিক বিষণ্ণতা, এনজাইটি ও ফোবিয়া কাউন্সিলিং',
        experienceYears: 11,
        specialties: [
            'অহেতুক অতিরিক্ত চিন্তা ও বুক ধড়ফড় সমাধান',
            'ব্লাড প্রেসার কমানোর স্বাভাবিক ব্যায়াম ও গাইড',
            'মাদক বা তামাক আসক্তি মুক্তি সহায়তা'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৭:৩০ (সোমবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ হেলথ পয়েন্ট, সেতাবগঞ্জ বাজার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বোচাগঞ্জে দুশ্চিন্তা মুক্ত জীবন গঠন ও নিয়মিত প্রেশার মনিটরিং বিশেষজ্ঞ।',
        status: 'approved'
    }
];

export default function BehaviorHypertensionPublicPage() {
    const [doctors, setDoctors] = useState(FALLBACK_DOCTOR_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchDoctors = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/behavior-hypertension`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctors(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctors(FALLBACK_DOCTOR_DATA);
        } catch (err) {
            setDoctors(FALLBACK_DOCTOR_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/behavior-hypertension`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
                fetchDoctors();
            } else {
                setToastMessage(data.message || 'আবেদন জমা দেওয়া ব্যর্থ হয়েছে।');
            }
        } catch (err) {
            setToastMessage('নেটওয়ার্ক সমস্যা! পরে চেষ্টা করুন।');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setToastMessage(''), 5000);
        }
    };

    const filteredDoctors = doctors.filter((doc) => {
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || (doc.upazila && doc.upazila === selectedUpazila);
        
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (doc.name && doc.name.toLowerCase().includes(q)) ||
            (doc.speciality && doc.speciality.toLowerCase().includes(q)) ||
            (doc.serviceType && doc.serviceType.toLowerCase().includes(q)) ||
            (doc.chamber && doc.chamber.toLowerCase().includes(q)) ||
            (doc.degree && doc.degree.toLowerCase().includes(q)) ||
            (doc.degrees && doc.degrees.toLowerCase().includes(q)) ||
            (doc.workplace && doc.workplace.toLowerCase().includes(q)) ||
            (doc.hospitalAffiliation && doc.hospitalAffiliation.toLowerCase().includes(q));

        let matchesCategory = true;
        if (selectedCategory !== 'সকল সেবা') {
            matchesCategory =
                (doc.serviceType && doc.serviceType === selectedCategory) ||
                (doc.speciality && doc.speciality.includes(selectedCategory)) ||
                (doc.services && doc.services.some((s) => s.includes(selectedCategory))) ||
                (doc.specialties && doc.specialties.some((s) => s.includes(selectedCategory)));
        }

        return matchesUpazila && matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Notification */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-teal-500">
                    <FiCheckCircle className="w-4 h-4 text-teal-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-teal-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-teal-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>চিকিৎসক যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-teal-950 to-emerald-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiHeart className="w-4 h-4 text-teal-300" />
                        <span>দিনাজপুর জেলা আচরণ, রক্তচাপ ও মানসিক স্বাস্থ্য বিশেষজ্ঞ ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        আচরণ, রক্তচাপ ইত্যাদি বিষয়ক বিশেষজ্ঞ (Psychiatry & BP)
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-teal-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        উচ্চ রক্তচাপ (Hypertension), মানসিক চাপ, আচরণগত সমস্যা, বিষণ্ণতা ও এনজাইটি বিশেষজ্ঞদের সরাসরি মোবাইল নম্বর ও চেম্বারের সময়সূচী।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ডাক্তারের নাম, ডিগ্রি, এলাকা বা বিষয় লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-md cursor-pointer"
                            >
                                {UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Category Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {BEHAVIOR_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-slate-950 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Count Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-sm font-black text-gray-800 flex items-center space-x-2">
                        <span>উপলব্ধ আচরণ ও রক্তচাপ বিশেষজ্ঞগণ</span>
                        <span className="bg-teal-100 text-teal-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredDoctors.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Specialists */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-teal-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো বিশেষজ্ঞ পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredDoctors.map((doc) => (
                            <div 
                                key={doc._id || doc.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={doc.photo || doc.image || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-900 text-[10px] font-black border border-teal-100">
                                                    {doc.experienceYears ? `${doc.experienceYears} বছর অভিজ্ঞতা` : doc.experience || 'অভিজ্ঞ বিশেষজ্ঞ'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-teal-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {(doc.degrees || doc.degree) && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees || doc.degree}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-teal-900 truncate">
                                                {doc.serviceType || doc.speciality}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-teal-700 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila || 'দিনাজপুর সদর'}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ সেবা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {(doc.specialties || doc.services || []).slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Visiting Fee */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-teal-700 w-3.5 h-3.5" />
                                            <span>পরামর্শ ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-teal-950 bg-teal-50 px-2.5 py-1 rounded-xl">
                                            {doc.visitingFee ? `৳${doc.visitingFee}` : doc.fee || 'আলোচনা সাপেক্ষে'}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Footer Actions */}
                                <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedDoctor(doc);
                                            setIsDetailOpen(true);
                                        }}
                                        className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold border border-gray-200 transition-colors"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>

                                    <a
                                        href={`tel:${doc.phone || doc.serialPhone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-teal-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
                                    >
                                        <FiPhone className="w-3.5 h-3.5" />
                                        <span>কল করুন</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <BehaviorHypertensionFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <BehaviorHypertensionDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedDoctor(null);
                }}
                doctor={selectedDoctor}
            />
        </div>
    );
}
