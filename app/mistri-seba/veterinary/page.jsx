'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import VeterinaryFormModal from '../../../src/features/veterinary/components/VeterinaryFormModal';
import VeterinaryDetailModal from '../../../src/features/veterinary/components/VeterinaryDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const VETERINARY_CATEGORIES = [
    'সকল পশু সেবা',
    'পশু চিকিৎসক & ভেটেরিনারি সার্জন',
    'গবাদিপশু (গরু, ছাগল ও মহিষ) কেয়ার',
    'পেট এনিমেল (বিড়াল, কুকুর ও পাখি) চিকিৎসা',
    'পোল্ট্রি খামার রোগ নির্ণয় & ভ্যাকসিনেশান',
    'কৃত্রিম প্রজনন & অ্যানিমেল অ্যাল্ট্রাসোনোগ্রাফি'
];

const FALLBACK_VETERINARY_DATA = [
    {
        id: 'vet_1001',
        name: 'ড. মো: গোলাম রব্বানী (প্রবীণ ভেটেরিনারি সার্জন)',
        degrees: 'DVM (BAU), MS in Surgery & Theriogenology',
        hospitalAffiliation: 'উপজেলা প্রাণিসম্পদ কর্মকর্তা, জেলা প্রাণিসম্পদ দপ্তর ও পশু হাসপাতাল, দিনাজপুর',
        phone: '01711-998811',
        alternatePhone: '01711-998812',
        photo: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পশু চিকিৎসক & ভেটেরিনারি সার্জন',
        experienceYears: 18,
        specialties: [
            'গরু, মহিষ ও ছাগলের সিজারিয়ান সার্জারি ও কঠিন প্রসব সেবা',
            'ক্যাট ও ডগ আল্ট্রাসোনোগ্রাফি ও স্পেইং নিউটারিং',
            'উচ্চ ফলনশীল বীজ প্রয়োগে কৃত্রিম প্রজনন (AI)'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পশু হাসপাতাল রোড, বালুবাড়ী, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৮ বছরের অভিজ্ঞ জ্যেষ্ঠ ভেটেরিনারি বিশেষজ্ঞ। বড় ও ছোট প্রাণীর জটিল শল্য চিকিৎসা ও আল্ট্রাসোনোগ্রাফির বিশ্বস্ত ঠিকানা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'vet_1002',
        name: 'ড. মোসাম্মাত ফাতেমা তুজ জোহরা (পেট ডক্টর)',
        degrees: 'DVM (HSTU), MS in Microbiology & Public Health',
        hospitalAffiliation: 'সহকারী অধ্যাপক, হাজী মোহাম্মদ দানেশ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (HSTU)',
        phone: '01712-887722',
        alternatePhone: '01712-887723',
        photo: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পেট এনিমেল (বিড়াল, কুকুর ও পাখি) চিকিৎসা',
        experienceYears: 12,
        specialties: [
            'বিড়াল ও কুকুরের চর্মরোগ, কানের ইনফেকশন ও গ্রুমিং',
            'জলাতঙ্ক (Rabies) ও প্যারভো ভাইরাস ভ্যাকসিনেশন',
            'পেট সার্জারি ও সুষম পেট ফুড পরামর্শ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৯:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'কেবি রোড, সুইহারী, দিনাজপুর পেট ক্লিনিক, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বিড়াল, কুকুর ও সৌখিন পাখির রোগ নিরাময় ও আধুনিক অস্ত্রোপচারে দিনাজপুরের জনপ্রিয় পেট স্পেশালিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'vet_1003',
        name: 'বীরগঞ্জ ভেটেরিনারি কেয়ার অ্যান্ড পোল্ট্রি ক্লিনিক',
        degrees: 'প্রফেশনাল ভেটেরিনারি টেকনিশিয়ান ও সার্জন টিম',
        hospitalAffiliation: 'বীরগঞ্জ উপজেলা প্রাণিসম্পদ উইং',
        phone: '01713-776633',
        alternatePhone: '01713-776634',
        photo: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গবাদিপশু (গরু, ছাগল ও মহিষ) কেয়ার',
        experienceYears: 15,
        specialties: [
            'গাভীর ওলান ফোলা (Mastitis) ও দুধ উৎপাদন বৃদ্ধি',
            'পোল্ট্রি খামারের রানীক্ষেত ও গামবোরো ডিজিজ সলিউশন',
            'কৃমিনাশক ড্রেঞ্চিং ও ভিটামিন সাপ্লিমেন্টেশান'
        ],
        visitingFee: 400,
        chamberTime: 'সকাল ৯:০০ - রাত ৮:০০ (খোলা প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'নতুন বাসস্ট্যান্ড এলাকা, বীরগঞ্জ ডেইরি ও পেট কেয়ার, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় ডেইরি খামারি ও পশু পালনকারীদের জরুরি চিকিৎসা এবং ওষুধ সরবরাহের পূর্ণাঙ্গ পয়েন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'vet_1004',
        name: 'ড. মো: শফিকুল ইসলাম (ভেটেরিনারি সার্জন)',
        degrees: 'DVM (HSTU), PGD in Poultry Disease',
        hospitalAffiliation: 'ভেটেরিনারি অফিসার, দিনাজপুর পশু হাসপাতাল',
        phone: '01714-665544',
        alternatePhone: '01714-665545',
        photo: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পোল্ট্রি খামার রোগ নির্ণয় & ভ্যাকসিনেশান',
        experienceYears: 13,
        specialties: [
            'ব্ল্যাক বেঙ্গল ছাগল ও ভেড়ার পিপিআর রোগ প্রতিরোধ',
            'খুরারোগ (FMD) ও তড়কা প্রতিরোধমূলক ভ্যাকসিন',
            'খামারের বায়ো-সিকিউরিটি ও ব্যাকটেরিয়াল স্প্রে'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, ফার্মার্স পেট এন্ড লাইভস্টক পয়েন্ট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'ছাগল ও ডেইরি খামারীদের খুরারোগ ও ভাইরাসজনিত মহামারী থেকে পশুপাখি সুরক্ষায় অভিজ্ঞ বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'vet_1005',
        name: 'ফুলবাড়ী পশু চিকিৎসা ও ডেইরি ফার্মিং কেয়ার',
        degrees: 'উপজেলা ভেটেরিনারি অফিসার ও সার্জন টিম',
        hospitalAffiliation: 'ফুলবাড়ী উপজেলা প্রাণিসম্পদ কেন্দ্র',
        phone: '01715-554433',
        alternatePhone: '01715-554434',
        photo: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কৃত্রিম প্রজনন & অ্যানিমেল অ্যাল্ট্রাসোনোগ্রাফি',
        experienceYears: 10,
        specialties: [
            'গাভীর উন্নত জাতের কৃত্রিম প্রজনন (Artificial Insemination)',
            'বাছুরের ক্ষতিকর পাতলা পায়খানা ও নিউমোনিয়া কেয়ার',
            'কাঁচা ঘাস ও সাইলেজ খাবার প্রস্তুত পরামর্শ'
        ],
        visitingFee: 400,
        chamberTime: 'সকাল ৯:৩০ - সন্ধ্যা ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'মেডিকেল রোড, ফুলবাড়ী অ্যানিমেল কেয়ার সেন্টার, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে গাভীর সুপ্রজনন নিশ্চিত করতে কৃত্রিম প্রজনন ও দুগ্ধ উৎপাদন বৃদ্ধিতে নিবেদিত প্রাণিসম্পদ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'vet_1006',
        name: 'পার্বতীপুর লাইভস্টক & পেট কেয়ার সেন্টার',
        degrees: 'DVM, MS in Veterinary Medicine',
        hospitalAffiliation: 'কনসালটেন্ট, পার্বতীপুর উপজেলা প্রাণিসম্পদ কমপ্লেক্স',
        phone: '01716-443322',
        alternatePhone: '01716-443323',
        photo: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পেট এনিমেল (বিড়াল, কুকুর ও পাখি) চিকিৎসা',
        experienceYears: 11,
        specialties: [
            'সৌখিন পাখি, খরগোশ ও কবুতরের চিকিৎসা',
            'কুকুরের র্যাবিস ভ্যাকসিনেশান ও কৃমিনাশক ডোজ',
            'পশুর রক্তস্বল্পতা ও শারীরিক গঠন মনিটরিং'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'রেলওয়ে জংশন মোড়, পার্বতীপুর পেট হাসপিটাল, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে শখের বিড়াল, কুকুর, কবুতর ও গবাদিপশুর উন্নত চিকিৎসায় বিশ্বস্ত চিকিৎসালয়।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function VeterinaryPublicPage() {
    const [doctors, setDoctors] = useState(FALLBACK_VETERINARY_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল পশু সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchVeterinaryServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/veterinary`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctors(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctors(FALLBACK_VETERINARY_DATA);
        } catch (err) {
            setDoctors(FALLBACK_VETERINARY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVeterinaryServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/veterinary`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
                fetchVeterinaryServices();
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
        if (selectedCategory !== 'সকল পশু সেবা') {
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
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-emerald-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-emerald-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>পশু চিকিৎসক যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-teal-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল পশু চিকিৎসক (Veterinary) & পেট ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        পশু চিকিৎসক & ভেটেরিনারি সার্জন (Veterinary Doctor) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        গবাদিপশু (গরু, মহিষ, ছাগল), বিড়াল-কুকুর পেট চিকিৎসা, আল্ট্রাসোনোগ্রাফি, কৃত্রিম প্রজনন ও পোল্ট্রি খামার বিশেষজ্ঞদের সরাসরি মোবাইল নম্বর ও চেম্বারের ঠিকানা।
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
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md cursor-pointer"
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
                        {VETERINARY_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ পশু চিকিৎসক ও ভেটেরিনারি কেয়ার সেন্টার</span>
                        <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredDoctors.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Veterinarians */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">পশু চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো পশু চিকিৎসক পাওয়া যায়নি</h3>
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
                                            src={doc.photo || doc.image || 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-900 text-[10px] font-black border border-emerald-100">
                                                    {doc.experienceYears ? `${doc.experienceYears} বছর অভিজ্ঞতা` : doc.experience || 'অভিজ্ঞ ভেটেরিনারিয়ান'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {(doc.degrees || doc.degree) && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees || doc.degree}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-emerald-900 truncate">
                                                {doc.serviceType || doc.speciality}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-700 w-3 h-3 flex-shrink-0" />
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

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-emerald-700 w-3.5 h-3.5" />
                                            <span>পরামর্শ ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-emerald-950 bg-emerald-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-emerald-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <VeterinaryFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <VeterinaryDetailModal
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
