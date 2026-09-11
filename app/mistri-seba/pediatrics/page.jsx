'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import PediatricsFormModal from '../../../src/features/pediatrics/components/PediatricsFormModal';
import PediatricsDetailModal from '../../../src/features/pediatrics/components/PediatricsDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PEDIATRICS_CATEGORIES = [
    'সকল শিশু সেবা',
    'শিশু রোগ বিশেষজ্ঞ & নবজাতক কেয়ার',
    'নবজাতক এনআইসিইউ & জটিল শিশু আইসিইউ',
    'শিশু নিউরোলজি, অটিজম & বৃদ্ধি বিকাশ',
    'শিশু হৃদরোগ & কিডনি চিকিৎসা',
    'শিশু টিকাদান & সংক্রামক রোগ প্রতিরোধ'
];

const FALLBACK_PEDIATRICS_DATA = [
    {
        id: 'ped_1001',
        name: 'অধ্যাপক ড. মো: রফিকুল ইসলাম (শিশু রোগ বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS (Pediatrics), MD (Child Health)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (শিশু রোগ বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01711-889901',
        alternatePhone: '01711-889902',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু রোগ বিশেষজ্ঞ & নবজাতক কেয়ার',
        experienceYears: 22,
        specialties: [
            'এনআইসিইউ (NICU) ও পিকিউ (PICU) জটিল শিশু কনসালটেশন',
            'নবজাতকের বিপজ্জনক জন্ডিস ও শ্বাসকষ্ট নিরাময়',
            'শিশুর হাঁপানি, এলার্জি ও নিউমোনিয়া কেয়ার'
        ],
        visitingFee: 1000,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, দিনাজপুর চাইল্ড কেয়ার ও নিউবর্ন সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: '২২ বছরের অভিজ্ঞ জ্যেষ্ঠ শিশু রোগ ও নবজাতক আইসিইউ বিশেষজ্ঞ। শিশুদের যেকোনো জটিল রোগে নির্ভরতার প্রতীক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ped_1002',
        name: 'ড. মোসাম্মাত সাবরিনা পারভীন (শিশু নিউরোলজি ও পুষ্টিবিদ)',
        degrees: 'MBBS, DCH (DU), Fellow in Child Development',
        hospitalAffiliation: 'কনসালটেন্ট (শিশু বিভাগ), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01712-778811',
        alternatePhone: '01712-778812',
        photo: 'https://images.unsplash.com/photo-1594824813566-88855ce78347?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু নিউরোলজি, অটিজম & বৃদ্ধি বিকাশ',
        experienceYears: 15,
        specialties: [
            'শিশুর মানসিক বিকাশ, কথা বলতে দেরী হওয়া ও অটিজম অ্যাসেসমেন্ট',
            'শিশু খিঁচুনি (Epilepsy) ও নার্ভাস সিস্টেম রিহ্যাবিলিটেশন',
            'খাদ্যে অরুচি ও শিশুদের সুষম পুষ্টি পরিকল্পনা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল মোড়, মাদার এন্ড চাইল্ড মেডিকেল সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'শিশুদের তোতলামি, খিঁচুনি, অটিজম ও মানসিক বৃদ্ধির সমাধানে দিনাজপুরের প্রখ্যাত চাইল্ড ডেভেলপমেন্ট বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ped_1003',
        name: 'বীরগঞ্জ চাইল্ড কেয়ার ও ভ্যাকসিনেশন সেন্টার',
        title: 'বিশেষায়িত শিশু ও নবজাতক ক্লিনিক',
        degrees: 'প্রফেশনাল পেডিয়াট্রিক ও ইমার্জেন্সি নার্সিং টিম',
        hospitalAffiliation: 'বীরগঞ্জ উপজেলা চাইল্ড উইং',
        phone: '01713-667722',
        alternatePhone: '01713-667723',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু টিকাদান & সংক্রামক রোগ প্রতিরোধ',
        experienceYears: 12,
        specialties: [
            '২৪ ঘণ্টা নবজাতকের অক্সিজেন ও সাকশন ফটোথেরাপি',
            'শিশুর টাইফয়েড, ডেঙ্গু ও ডায়রিয়া ইমার্জেন্সি সাপোর্ট',
            'ইপিআই ও আন্তর্জাতিক বিশ্বমানের শিশু ভ্যাকসিনেশান'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (খোলা প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'নতুন বাসস্ট্যান্ড এলাকা, বীরগঞ্জ চাইল্ড কেয়ার সেন্টার, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় শিশুদের জরুরি অক্সিজেন, নেবুলাইজার এবং বিশ্বমানের ভ্যাকসিনেশন প্রদানের নির্ভরযোগ্য সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ped_1004',
        name: 'ড. মো: কামরুল হাসান (শিশু হৃদরোগ ও কিডনি বিশেষজ্ঞ)',
        degrees: 'MBBS, MD (Pediatrics), Training in Pediatric Cardiology',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (শিশু বিভাগ), দিনাজপুর মেডিকেল কলেজ',
        phone: '01714-556633',
        alternatePhone: '01714-556634',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু হৃদরোগ & কিডনি চিকিৎসা',
        experienceYears: 14,
        specialties: [
            'শিশুদের জন্মগত হৃদরোগ (Congenital Heart Defects) ও ইকোকার্ডিওগ্রাফি',
            'শিশুর মূত্রনালীর ইনফেকশন ও নেফোটিক সিন্ড্রোম',
            'শিশুর হঠাৎ উচ্চ জ্বর ও খিঁচুনি ম্যানেজমেন্ট'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (বৃহস্পতিবার ও শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, সেবা শিশু হাসপাতাল ও ডায়াগনস্টিক, দিনাজপুর সদর',
        isAvailable: true,
        description: 'শিশুর জন্মগত হার্টের ছিদ্র ডায়াগনোসিস ও জটিল কিডনি রোগে বিশেষ প্রশিক্ষণপ্রাপ্ত শিশু রোগ বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ped_1005',
        name: 'ফুলবাড়ী কিডস কেয়ার অ্যান্ড নিউবর্ন ক্লিনিক',
        degrees: 'অভিজ্ঞ শিশু ও এনআইসিইউ মেডিকেল টিম',
        hospitalAffiliation: 'ফুলবাড়ী হেলথ কেয়ার সেন্টার',
        phone: '01715-445544',
        alternatePhone: '01715-445545',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'শিশু রোগ বিশেষজ্ঞ & নবজাতক কেয়ার',
        experienceYears: 10,
        specialties: [
            'শিশুর তীব্র জ্বর, কাশি ও কফ সমস্যা সমাধান',
            'পানিশূন্যতা দূরীকরণে ওআরএস ও ডিজিটাল আইভি স্যালাইন',
            'বয়স অনুযায়ী স্বাভাবিক বৃদ্ধি ও ওজন পরীক্ষা'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'মেডিকেল রোড, ফুলবাড়ী কিডস কেয়ার সেন্টার, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে শিশুদের জ্বর, বমি, ডায়রিয়া ও শ্বাসনালীর ইনফেকশনের সুচিকিৎসায় নিয়োজিত আধুনিক ক্লিনিক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ped_1006',
        name: 'পার্বতীপুর নিউবর্ন এন্ড পেডিয়াট্রিক ক্লিনিক',
        degrees: 'MBBS, DCH (Pediatrics)',
        hospitalAffiliation: 'কনসালট্যান্ট, পার্বতীপুর উপজেলা স্বাস্থ্য কমপ্লেক্স',
        phone: '01716-334455',
        alternatePhone: '01716-334456',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নবজাতক এনআইসিইউ & জটিল শিশু আইসিইউ',
        experienceYears: 11,
        specialties: [
            'কম ওজনের নবজাতকের বিশেষ ইনকিউবেটর কেয়ার',
            'নবজাতকের জন্ডিস ফটোথেরাপি ইউনিট',
            'মায়ের দুধ পান করানোর সঠিক প্রশিক্ষণ'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'রেলওয়ে জংশন মোড়, পার্বতীপুর নিউবর্ন সেন্টার, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর অঞ্চলে কম ওজনের নবজাতক শিশু ও প্রসূতি মায়ের বিশেষ চিকিৎসায় নিবেদিত পেডিয়াট্রিক চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function PediatricsPublicPage() {
    const [doctors, setDoctors] = useState(FALLBACK_PEDIATRICS_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল শিশু সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchPediatrics = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/pediatrics`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctors(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctors(FALLBACK_PEDIATRICS_DATA);
        } catch (err) {
            setDoctors(FALLBACK_PEDIATRICS_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPediatrics();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/pediatrics`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
                fetchPediatrics();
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
        if (selectedCategory !== 'সকল শিশু সেবা') {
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
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-sky-700">
                    <FiCheckCircle className="w-4 h-4 text-sky-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-sky-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-sky-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>শিশু বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-sky-950 to-indigo-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-sky-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল শিশু রোগ (Pediatrics) & নবজাতক ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        শিশু রোগ বিশেষজ্ঞ (Pediatrics & Child Health) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-sky-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        নবজাতকের নিবিড় যত্ন (NICU), শিশু নিউরোলজি, অটিজম, মানসিক ও শারীরিক বৃদ্ধি, হাঁপানি এবং টিকাদান সেন্টারের চেম্বার ঠিকানা ও সরাসরি সিরিয়াল নম্বর।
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
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-sky-400 shadow-md cursor-pointer"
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
                        {PEDIATRICS_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ শিশু রোগ বিশেষজ্ঞ ও চাইল্ড কেয়ার সেন্টার</span>
                        <span className="bg-sky-100 text-sky-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredDoctors.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Pediatricians */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-sky-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">শিশু বিশেষজ্ঞদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো শিশু রোগ বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            src={doc.photo || doc.image || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-sky-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-900 text-[10px] font-black border border-sky-100">
                                                    {doc.experienceYears ? `${doc.experienceYears} বছর অভিজ্ঞতা` : doc.experience || 'অভিজ্ঞ পেডিয়াট্রিশিয়ান'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-sky-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {(doc.degrees || doc.degree) && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees || doc.degree}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-sky-900 truncate">
                                                {doc.serviceType || doc.speciality}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-sky-700 w-3 h-3 flex-shrink-0" />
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
                                            <FiDollarSign className="text-sky-700 w-3.5 h-3.5" />
                                            <span>পরামর্শ ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-sky-950 bg-sky-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-sky-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <PediatricsFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <PediatricsDetailModal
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
