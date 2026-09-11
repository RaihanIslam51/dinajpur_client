'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import PhysiotherapyFormModal from '../../../src/features/physiotherapy/components/PhysiotherapyFormModal';
import PhysiotherapyDetailModal from '../../../src/features/physiotherapy/components/PhysiotherapyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PHYSIO_CATEGORIES = [
    'সকল ফিজিওথেরাপি সেবা',
    'কনসালটেন্ট ফিজিওথেরাপিস্ট ও নিউরো-রিহ্যাব স্পেশালিস্ট',
    'স্ট্রোক প্যারালাইসিস ও নিউরো কেয়ার',
    'কোমর, ঘাড় ও হাঁটু ব্যথার ম্যানুয়াল থেরাপি',
    'স্পোর্টস ইনজুরি ও জয়েন্ট রিহ্যাবিলিটেশন',
    'প্রতিবন্ধী শিশু ও বিকাশজনিত ফিজিওথেরাপি'
];

const FALLBACK_PHYSIO_DATA = [
    {
        id: 'pt_1001',
        name: 'ড. মো: মাহমুদুল হাসান (পিপিটি)',
        degrees: 'BPT (DU), MPT (Musculoskeletal), PGD in Sports Medicine',
        hospitalAffiliation: 'প্রধান কনসালটেন্ট, এম আব্দুর রহিম মেডিকেল কলেজ ও হাসপাতাল, দিনাজপুর',
        phone: '01711-332211',
        alternatePhone: '01711-332212',
        photo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কনসালটেন্ট ফিজিওথেরাপিস্ট ও নিউরো-রিহ্যাব স্পেশালিস্ট',
        experienceYears: 15,
        specialties: [
            'পিএলআইডি (PLID) বা ডিস্ক প্রোল্যাপ্স জটিলতা নিরাময়',
            'হাঁটু ক্ষয় (Osteoarthritis) ও কাঁধ জমে যাওয়া (Frozen Shoulder)',
            'কম্পিউটারাইজড সারভিক্যাল ও লাম্বার ট্র্যাকশন'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'দিনাজপুর ফিজিওথেরাপি অ্যান্ড রিহ্যাব সেন্টার, কেবি রোড, সুইহারী, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৫ বছরের অভিজ্ঞ ফিজিওথেরাপি বিশেষজ্ঞ। কোমর, ঘাড়, হাঁটু ব্যথা ও স্পাইন জটিলতায় আধুনিক ম্যানুয়াল থেরাপির বিশ্বস্ত ঠিকানা।',
        status: 'approved'
    },
    {
        id: 'pt_1002',
        name: 'ড. মোসাম্মাত ফাতেমা পারভীন (নিউরো-রিহ্যাব স্পেশালিস্ট)',
        degrees: 'BPT (CRP), MS in Disability Studies (DU)',
        hospitalAffiliation: 'কনসালটেন্ট, ২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতাল, দিনাজপুর',
        phone: '01712-445566',
        alternatePhone: '01712-445567',
        photo: 'https://images.unsplash.com/photo-1594824813566-88855ce78905?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্ট্রোক প্যারালাইসিস ও নিউরো কেয়ার',
        experienceYears: 13,
        specialties: [
            'স্ট্রোক পরবর্তী অবশ অঙ্গ সক্রিয়করণ ও চালনা শিক্ষা',
            'মুখের বেলস পালসি (Bell\'s Palsy) মাসাজ ও স্টিমুলেশন',
            'প্রতিবন্ধী শিশুদের পেশির নমনীয়তা ও হাঁটার থেরাপি'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৯:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'লাইফ স্পাইন অ্যান্ড নিউরো ফিজিওথেরাপি কেয়ার, জেল রোড, বালুবাড়ী, দিনাজপুর সদর',
        isAvailable: true,
        description: 'স্ট্রোক প্যারালাইসিস ও মুখ বেঁকে যাওয়া রোগীদের সফল পুনর্বাসনে দিনাজপুরের অভিজ্ঞ নিউরো ফিজিওথেরাপিস্ট।',
        status: 'approved'
    },
    {
        id: 'pt_1003',
        name: 'বীরগঞ্জ আধুনিক ফিজিওথেরাপি অ্যান্ড পেন কেয়ার',
        degrees: 'সিনিয়র ফিজিওথেরাপিস্ট ও ড্রায় নিডলিং বিশেষজ্ঞ টিম',
        hospitalAffiliation: 'বীরগঞ্জ উপজেলা স্বাস্থ্য কমপ্লেক্স উইং',
        phone: '01713-556677',
        alternatePhone: '01713-556678',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কোমর, ঘাড় ও হাঁটু ব্যথার ম্যানুয়াল থেরাপি',
        experienceYears: 12,
        specialties: [
            'পায়ের গোড়ালি ব্যথা (Plantar Fasciitis) থেরাপি',
            'সায়াটিকার তীব্র কোমর থেকে পা পর্যন্ত টান ধরা ব্যথা নিরাময়',
            'ড্রাই নিডলিং ও ট্রিগার পয়েন্ট থেরাপি'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - রাত ৮:০০ (খোলা প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ ফিজিওথেরাপি সেন্টার, নতুন বাসস্ট্যান্ড এলাকা, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় দীর্ঘমেয়াদী বাত ব্যথা, সায়াটিকা ও পেশির টানের আধুনিক ফিজিওথেরাপি পয়েন্ট।',
        status: 'approved'
    },
    {
        id: 'pt_1004',
        name: 'ড. মো: তানজিম আহমেদ (বিপিটি)',
        degrees: 'BPT (DU), Certified Kinesio Taping Practitioner',
        hospitalAffiliation: 'কনসালটেন্ট, দিনাজপুর স্পোর্টস অ্যাথলেটিক একাডেমি',
        phone: '01714-667788',
        alternatePhone: '01714-667789',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্পোর্টস ইনজুরি ও জয়েন্ট রিহ্যাবিলিটেশন',
        experienceYears: 10,
        specialties: [
            'ACL ও লিগামেন্ট অপারেশনের পর হাঁটু ভাঁজ করা থেরাপি',
            'কনুই ও কাঁধের লিগামেন্ট স্প্রেইন নিরাময়',
            'কাইনেসিও টেপিং ও মাসল কেয়ার'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর ফিজিওথেরাপি ও অর্থো রিহ্যাব, রেলওয়ে জংশন মোড়, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'খেলোয়াড়দের ইনজুরি ও হাড় অপারেশনের পর দ্রুত স্বাভাবিক চলাফেরায় ফিজিওথেরাপি রিহ্যাব স্পেশালিস্ট।',
        status: 'approved'
    },
    {
        id: 'pt_1005',
        name: 'ফুলবাড়ী রিহ্যাবিলিটেশন ও ফিজিওথেরাপি ক্লিনিক',
        degrees: 'বিপিটি ও ফিজিওথেরাপি টেকনোলজিস্ট দল',
        hospitalAffiliation: 'ফুলবাড়ী উপজেলা প্রাণিসম্পদ সংলগ্ন হেলথ সেন্টার',
        phone: '01715-778899',
        alternatePhone: '01715-778800',
        photo: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কোমর, ঘাড় ও হাঁটু ব্যথার ম্যানুয়াল থেরাপি',
        experienceYears: 9,
        specialties: [
            'সারভিক্যাল স্পন্ডাইলোসিস বা ঘাড়ে ব্যথা থেরাপি',
            'হাঁটুর জন্য আইআরআর (IRR) ও হিট থেরাপি',
            'শরীরের প্যারালাইজড অংশ মাসাজ ও মোবিলাইজেশন'
        ],
        visitingFee: 400,
        chamberTime: 'সকাল ৯:৩০ - সন্ধ্যা ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী ফিজিওথেরাপি অ্যান্ড পেন রিলিফ, মেডিকেল রোড, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে মেরুদণ্ড ব্যথা ও জয়েন্ট স্টিফনেসের দ্রুত শমনের ফিজিওথেরাপি কেন্দ্র।',
        status: 'approved'
    },
    {
        id: 'pt_1006',
        name: 'বোচাগঞ্জ ডিজিটাল ফিজিওথেরাপি সেন্টার',
        degrees: 'BPT (HSTU), MS in Rehabilitation',
        hospitalAffiliation: 'বোচাগঞ্জ পশু হাসপাতাল মোড় সংলগ্ন হেলথ কমপ্লেক্স',
        phone: '01716-889900',
        alternatePhone: '01716-889901',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্ট্রোক প্যারালাইসিস ও নিউরো কেয়ার',
        experienceYears: 11,
        specialties: [
            'কোমর ও পিঠের শক্ত পেশি নরমকরণ',
            'হাঁটুর লিগামেন্ট ইনজুরি থেরাপি',
            'ইলেকট্রিক স্পাইনাল ট্র্যাকশন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৭:৩০ (সোমবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ ফিজিওথেরাপি পয়েন্ট, সেতাবগঞ্জ বাজার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে উন্নত মেসিন ও অভিজ্ঞ থেরাপিস্ট দ্বারা সায়াটিকা ও প্যারালাইসিস ফিজিওথেরাপি।',
        status: 'approved'
    }
];

export default function PhysiotherapyPublicPage() {
    const [doctors, setDoctors] = useState(FALLBACK_PHYSIO_DATA);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ফিজিওথেরাপি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchPhysiotherapyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/physiotherapy`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctors(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctors(FALLBACK_PHYSIO_DATA);
        } catch (err) {
            setDoctors(FALLBACK_PHYSIO_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPhysiotherapyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/physiotherapy`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
                setIsFormOpen(false);
                fetchPhysiotherapyServices();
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
        if (selectedCategory !== 'সকল ফিজিওথেরাপি সেবা') {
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
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-500">
                    <FiCheckCircle className="w-4 h-4 text-cyan-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-cyan-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>ফিজিওথেরাপিস্ট যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা ফিজিওথেরাপি (Physiotherapy) & রিহ্যাব সেন্টার ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ফিজিওথেরাপি & নিউরো-রিহ্যাব (Physiotherapy) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        স্ট্রোক প্যারালাইসিস, কোমর, ঘাড় ও হাঁটু ব্যথা, স্পাইন প্রোল্যাপ্স, ফেসিয়াল পালসি ও স্পোর্টস ইনজুরি বিশেষজ্ঞদের সরাসরি ফোন নম্বর ও চেম্বার সময়সূচী।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ফিজিওথেরাপিস্টের নাম, ডিগ্রি, এলাকা বা থেরাপি লিখে খুঁজুন..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-md cursor-pointer"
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
                        {PHYSIO_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ ফিজিওথেরাপি স্পেশালিস্ট ও রিহ্যাব সেন্টার</span>
                        <span className="bg-cyan-100 text-cyan-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredDoctors.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Specialists */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ফিজিওথেরাপিস্টদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ফিজিওথেরাপিস্ট পাওয়া যায়নি</h3>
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
                                            src={doc.photo || doc.image || 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-900 text-[10px] font-black border border-cyan-100">
                                                    {doc.experienceYears ? `${doc.experienceYears} বছর অভিজ্ঞতা` : doc.experience || 'অভিজ্ঞ ফিজিওথেরাপিস্ট'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-cyan-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {(doc.degrees || doc.degree) && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees || doc.degree}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-cyan-900 truncate">
                                                {doc.serviceType || doc.speciality}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-cyan-700 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila || 'দিনাজপুর সদর'}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ থেরাপি সেবা:</p>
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
                                            <FiDollarSign className="text-cyan-700 w-3.5 h-3.5" />
                                            <span>পরামর্শ / সেশন ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-cyan-950 bg-cyan-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <PhysiotherapyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <PhysiotherapyDetailModal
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
