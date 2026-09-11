'use client';
import React, { useState, useEffect } from 'react';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiClock, 
    FiPlus, FiBriefcase, FiFilter, FiUserCheck, FiDollarSign, FiInfo
} from 'react-icons/fi';
import ElectricianFormModal from '../../../src/features/electrician/components/ElectricianFormModal';
import ElectricianDetailModal from '../../../src/features/electrician/components/ElectricianDetailModal';

const DINAJPUR_UPAZILAS = [
    'সকল উপজেলা',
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

const ELECTRICIAN_SPECIALTIES = [
    'সকল বিশেষজ্ঞতা',
    'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)',
    'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান',
    'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন',
    'ইলেক্ট্রিক গিজার ও আইপিএস (IPS) / ইনভার্টার কানেকশন',
    'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন',
    'ইন্ডাস্ট্রিয়াল ৩-ফেজ মোটর ও কন্ট্রোল প্যানেল সার্ভিস',
    'ইলেকট্রিক ইমারজেন্সি সার্ভিস (২৪/৭)',
    'আর্থিং (Earthing) ও থ্রি-ফেজ লোড ব্যালান্সিং'
];

const FALLBACK_ELECTRICIAN_LIST = [
    {
        id: 'electrician_1001',
        name: 'মোঃ আজহারুল ইসলাম (হেড ইলেকট্রিক ওয়্যারিং ও ইন্ডাস্ট্রিয়াল প্যানেল বিশেষজ্ঞ)',
        phone: '01712-887766',
        alternatePhone: '01819-112233',
        photo: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 12,
        specialties: [
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)',
            'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান',
            'ইন্ডাস্ট্রিয়াল ৩-ফেজ মোটর ও কন্ট্রোল প্যানেল সার্ভিস'
        ],
        dailyWage: 800,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মডার্ন মোড়, পাওয়ার হাউজ সংলগ্ন, দিনাজপুর সদর',
        isAvailable: true,
        description: '১২ বছরের অভিজ্ঞ সার্টিফাইড প্রধান ইলেকট্রিশিয়ান। বাসা-বাড়ি, কমার্শিয়াল ভবন ও ফ্যাক্টরির সম্পূর্ণ নিরাপদ ইলেকট্রিক ওয়্যারিং ও থ্রি-ফেজ কন্ট্রোল প্যানেল তৈরিতে পারদর্শী।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'electrician_1002',
        name: 'মোঃ শফিকুল ইসলাম (ইমারজেন্সি শর্ট সার্কিট ও আইপিএস স্পেশালিস্ট)',
        phone: '01733-556677',
        alternatePhone: '01912-334455',
        photo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: [
            'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান',
            'ইলেক্ট্রিক গিজার ও আইপিএস (IPS) / ইনভার্টার কানেকশন',
            'ইলেকট্রিক ইমারজেন্সি সার্ভিস (২৪/৭)'
        ],
        dailyWage: 750,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'গনেশতলা, বিদ্যুৎ অফিস গলি, দিনাজপুর সদর',
        isAvailable: true,
        description: 'জরুরি ইলেকট্রিক ফল্ট ও ফিউজ ট্রিপিং দ্রুত সমাধান করি। আইপিএস, ব্যাটারি সেটআপ ও ইলেকট্রিক গিজার কানেকশনে দীর্ঘদিনের অভিজ্ঞতা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1003',
        name: 'মোঃ রুবেল হোসেন',
        phone: '01822-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন',
            'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন',
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)'
        ],
        dailyWage: 650,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পুরানো বাজার, ইলেকট্রিক পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'নতুন বাসা-বাড়ির কন্সিলেড ও ওপেন ওয়্যারিং, ডিস্ট্রিবিউশন বোর্ড (DB), সাব-মিটার এবং লাইটিং সেটআপ নিখুঁতভাবে করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1004',
        name: 'মোঃ জিয়াউর রহমান',
        phone: '01911-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: [
            'আর্থিং (Earthing) ও থ্রি-ফেজ লোড ব্যালান্সিং',
            'ইন্ডাস্ট্রিয়াল ৩-ফেজ মোটর ও কন্ট্রোল প্যানেল সার্ভিস',
            'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন'
        ],
        dailyWage: 700,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর নতুন বাজার, রেলওয়ে কলোনি মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর ও আশপাশের এলাকায় রাইস মিল, ওয়ার্কশপ এবং বাসা-বাড়ির আর্থিং, কপার কেব্লিং ও সার্কিট ব্রেকার ইন্সটলেশন সার্ভিস প্রদান করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1005',
        name: 'মোঃ জাহাঙ্গীর আলম',
        phone: '01715-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: [
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)',
            'ইলেক্ট্রিক গিজার ও আইপিএস (IPS) / ইনভার্টার কানেকশন',
            'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন'
        ],
        dailyWage: 700,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, বিদ্যুৎ সার্ভিস সেন্টার, দিনাজপুর',
        isAvailable: true,
        description: '১০ বছরের দক্ষ ইলেকট্রিশিয়ান। নতুন বাড়ি, দোকান বা অফিসের কমপ্লিট বিদ্যুৎ ওয়্যারিং ও ডেকোরেটিভ লাইটিং কাজ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1006',
        name: 'মোঃ কামরুল হাসান',
        phone: '01833-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান',
            'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন',
            'ইলেকট্রিক ইমারজেন্সি সার্ভিস (২৪/৭)'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দর ও রানীরবন্দর এলাকায় যেকোনো জরুরি ইলেকট্রিক সমস্যা, লাইট-ফ্যান ফিটিং ও সার্কিট ব্রেকার চেঞ্জ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1007',
        name: 'মোঃ সাখাওয়াত হোসেন',
        phone: '01744-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        experienceYears: 11,
        specialties: [
            'আর্থিং (Earthing) ও থ্রি-ফেজ লোড ব্যালান্সিং',
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)',
            'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন'
        ],
        dailyWage: 800,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার গলি, ইলেকট্রিক ইলেকট্রনিক্স, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ এলাকায় বড় বিল্ডিং, মার্কেট ও বহুতল ভবনের প্রফেশনাল পাইপ ফিলিং ও থ্রি-ফেজ ডিস্ট্রিবিউশন কাজ করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1008',
        name: 'মোঃ মিজানুর রহমান',
        phone: '01925-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 5,
        specialties: [
            'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন',
            'ইলেক্ট্রিক গিজার ও আইপিএস (IPS) / ইনভার্টার কানেকশন'
        ],
        dailyWage: 550,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা পাকেরহাট বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'পাকেরহাট ও খানসামা এলাকায় সাশ্রয়ী খরচে নতুন ইলেকট্রিক ফিটিংস ও আইপিএস সার্ভিস প্রদান করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1009',
        name: 'মোঃ তারিকুল ইসলাম',
        phone: '01755-998800',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: [
            'ইলেকট্রিক ইমারজেন্সি সার্ভিস (২৪/৭)',
            'শর্ট সার্কিট (Short Circuit) ও ফিউজ/এমসিবি (MCB) ট্রিপ সমাধান',
            'সাব-মিটার ও মেইন সুইচ ইনস্টলেশন'
        ],
        dailyWage: 650,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ তিলক রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জ ও বোচাগঞ্জে বাসাবাড়ির কারেন্ট চলে যাওয়া, সুইচ গ্যাং বোর্ড ড্যামেজ ও সাব-মিটার বসানোর কাজ করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1010',
        name: 'মোঃ ফারুক হোসেন',
        phone: '01866-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)',
            'ফ্যান, লাইট, সুইচ-সকেট ও বোর্ড ইনস্টলেশন',
            'ইলেক্ট্রিক গিজার ও আইপিএস (IPS) / ইনভার্টার কানেকশন'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'বিরল',
        address: 'বিরল বাসস্ট্যান্ড সংলগ্ন ইলেকট্রিক কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'বিরল উপজেলায় সততা ও দক্ষতার সাথে ইলেকট্রিক কাজ সম্পন্ন করি। জরুরি ডাক পাওয়ার সাথে সাথে উপস্থিত হই।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'electrician_1011',
        name: 'মোঃ হারুনুর রশীদ',
        phone: '01777-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        experienceYears: 13,
        specialties: [
            'ইন্ডাস্ট্রিয়াল ৩-ফেজ মোটর ও কন্ট্রোল প্যানেল সার্ভিস',
            'আর্থিং (Earthing) ও থ্রি-ফেজ লোড ব্যালান্সিং',
            'হোম ও অফিস বিল্ডিং ইলেকট্রিক ওয়ারিং (Wiring)'
        ],
        dailyWage: 850,
        district: 'দিনাজপুর',
        upazila: 'হাকিমপুর',
        address: 'হিলি স্থলবন্দর মোড়, হাকিমপুর, দিনাজপুর',
        isAvailable: true,
        description: '১৩ বছরের অভিজ্ঞ প্রফেশনাল ইলেকট্রিক মেকানিক। স্থলবন্দর সংলগ্ন ওয়ারহাউজ, মিল ও বড় ভবনের হেভি ইলেকট্রিক সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function ElectricianPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_ELECTRICIAN_LIST);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedSpecialty, setSelectedSpecialty] = useState('সকল বিশেষজ্ঞতা');
    const [onlyAvailable, setOnlyAvailable] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Feedback Toast
    const [submissionNotice, setSubmissionNotice] = useState(null);

    // Modals
    const [showFormModal, setShowFormModal] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchElectricians = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setIsLoading(false);
                    return;
                }
            }
        } catch (error) {
            console.error('API connection error, using fallback data:', error);
        }
        setMistriList(FALLBACK_ELECTRICIAN_LIST);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchElectricians();
    }, []);

    const showToast = (msg) => {
        setSubmissionNotice(msg);
        setTimeout(() => {
            setSubmissionNotice(null);
        }, 5000);
    };

    const handleFormSubmit = async (payload) => {
        setIsSubmitting(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/electrician`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                const data = await res.json();
                showToast(data.message || 'আপনার তথ্য পর্যালোচনার জন্য জমা হয়েছে, অনুমোদনের পর এটি তালিকায় দেখা যাবে।');
            } else {
                showToast('আপনার তথ্য পর্যালোচনার জন্য জমা হয়েছে, অনুমোদনের পর এটি তালিকায় দেখা যাবে।');
            }
        } catch (err) {
            showToast('আপনার তথ্য পর্যালোচনার জন্য জমা হয়েছে, অনুমোদনের পর এটি তালিকায় দেখা যাবে।');
        } finally {
            setIsSubmitting(false);
            setShowFormModal(false);
        }
    };

    // Filter Logic
    const filteredMistris = mistriList.filter((m) => {
        if (selectedUpazila !== 'সকল উপজেলা' && m.upazila !== selectedUpazila) {
            return false;
        }
        if (selectedSpecialty !== 'সকল বিশেষজ্ঞতা') {
            if (!m.specialties || !m.specialties.includes(selectedSpecialty)) {
                return false;
            }
        }
        if (onlyAvailable && !m.isAvailable) {
            return false;
        }
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase();
            const matchName = m.name.toLowerCase().includes(q);
            const matchAddress = m.address ? m.address.toLowerCase().includes(q) : false;
            const matchUpazila = m.upazila ? m.upazila.toLowerCase().includes(q) : false;
            const matchPhone = m.phone.includes(q);
            return matchName || matchAddress || matchUpazila || matchPhone;
        }
        return true;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16 font-siliguri">
            
            {/* Submission Toast Banner */}
            {submissionNotice && (
                <div className="fixed top-6 right-6 z-50 max-w-md bg-[#0E7C7B] text-white p-4 rounded-2xl shadow-2xl border border-white/20 flex items-start space-x-3 animate-bounce">
                    <FiCheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-extrabold text-sm">আবেদন গৃহীত হয়েছে!</h4>
                        <p className="text-xs text-white/90 font-medium mt-0.5">{submissionNotice}</p>
                    </div>
                </div>
            )}

            {/* Top Banner Header */}
            <div className="bg-gradient-to-r from-teal-900 via-[#0E7C7B] to-emerald-800 text-white py-12 px-4 sm:px-8 relative overflow-hidden shadow-md">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2">
                            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-extrabold text-emerald-200">
                                <span>⚡ মিস্ত্রি সেবা</span>
                                <span>•</span>
                                <span>দিনাজপুর জেলা</span>
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                                দক্ষ ইলেকট্রিশিয়ান ও ইলেকট্রিক ওয়্যারিং সেবা
                            </h1>
                            <p className="text-xs sm:text-sm text-white/85 max-w-2xl font-medium leading-relaxed">
                                দিনাজপুরের সকল উপজেলার অভিজ্ঞ ইলেকট্রিশিয়ান, শর্ট সার্কিট মেকানিক, আইপিএস ও ৩-ফেজ ইলেকট্রিক টেকনিশিয়ানদের প্রোফাইল ও যোগাযোগের নম্বর
                            </p>
                        </div>

                        <button
                            onClick={() => setShowFormModal(true)}
                            className="px-6 py-3.5 bg-white text-[#0E7C7B] hover:bg-emerald-50 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
                        >
                            <FiPlus className="w-5 h-5 text-[#0E7C7B]" />
                            <span>ইলেকট্রিশিয়ান হিসেবে যুক্ত হন</span>
                        </button>
                    </div>
                </div>

                {/* Decorative background shapes */}
                <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            </div>

            {/* Filter Section Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 -mt-6 relative z-20">
                <div className="bg-white rounded-3xl p-5 shadow-xl border border-gray-100 space-y-4">
                    
                    {/* Upper Filter Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-4 top-3.5 text-gray-400 text-sm" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="নাম, ঠিকানা বা মোবাইল খুজুন..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 text-xs font-medium focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all"
                            />
                        </div>

                        {/* Upazila Dropdown Filter */}
                        <div className="relative">
                            <FiMapPin className="absolute left-4 top-3.5 text-[#0E7C7B] text-sm" />
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-gray-200 text-xs font-bold text-gray-800 focus:ring-2 focus:ring-[#0E7C7B] outline-none transition-all bg-white appearance-none cursor-pointer"
                            >
                                {DINAJPUR_UPAZILAS.map((up) => (
                                    <option key={up} value={up}>{up}</option>
                                ))}
                            </select>
                        </div>

                        {/* Availability Toggle */}
                        <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-gray-200 bg-gray-50/50">
                            <span className="text-xs font-bold text-gray-700 flex items-center space-x-2">
                                <FiUserCheck className="text-emerald-600" />
                                <span>শুধুমাত্র কাজ করতে প্রস্তুত (Available)</span>
                            </span>
                            <button
                                type="button"
                                onClick={() => setOnlyAvailable(!onlyAvailable)}
                                className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                                    onlyAvailable ? 'bg-[#0E7C7B]' : 'bg-gray-300'
                                }`}
                            >
                                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                                    onlyAvailable ? 'translate-x-5' : 'translate-x-0'
                                }`} />
                            </button>
                        </div>
                    </div>

                    {/* Specialty Chips */}
                    <div className="pt-2 border-t border-gray-100">
                        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                            <span className="text-xs font-black text-gray-400 flex items-center space-x-1 flex-shrink-0 mr-1">
                                <FiFilter className="text-[#0E7C7B]" />
                                <span>কাজ:</span>
                            </span>
                            {ELECTRICIAN_SPECIALTIES.map((spec) => (
                                <button
                                    key={spec}
                                    onClick={() => setSelectedSpecialty(spec)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all flex-shrink-0 ${
                                        selectedSpecialty === spec
                                            ? 'bg-[#0E7C7B] text-white shadow-xs'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {spec}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Technicians List Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
                
                {/* Result Info */}
                <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-extrabold text-gray-600">
                        মোট ইলেকট্রিশিয়ান পাওয়া গেছে: <span className="text-[#0E7C7B]">{filteredMistris.length}</span> জন
                    </p>
                </div>

                {isLoading ? (
                    <div className="bg-white rounded-3xl p-12 text-center text-gray-400 border border-gray-100 shadow-xs">
                        <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-xs font-semibold">ইলেকট্রিশিয়ান তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredMistris.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center text-gray-500 border border-gray-100 shadow-xs space-y-2">
                        <FiInfo className="w-10 h-10 text-gray-300 mx-auto" />
                        <h3 className="text-base font-bold text-gray-700">কোনো ইলেকট্রিশিয়ান পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-400">অন্য কোনো উপজেলা বা ফিল্টার নির্বাচন করে দেখুন</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredMistris.map((mistri) => {
                            const id = mistri.id || mistri._id;
                            return (
                                <div
                                    key={id}
                                    className="bg-white rounded-3xl border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
                                >
                                    <div>
                                        {/* Card Header Profile */}
                                        <div className="p-5 flex items-start space-x-4 border-b border-gray-50">
                                            <div className="relative">
                                                <img
                                                    src={mistri.photo || 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80'}
                                                    alt={mistri.name}
                                                    className="w-16 h-16 rounded-2xl object-cover border-2 border-gray-100 group-hover:border-[#0E7C7B] transition-colors"
                                                />
                                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                                    mistri.isAvailable ? 'bg-emerald-500' : 'bg-amber-500'
                                                }`} title={mistri.isAvailable ? 'Available' : 'Busy'} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center space-x-1 text-[11px] font-bold text-[#0E7C7B] mb-0.5">
                                                    <span>{mistri.upazila}</span>
                                                    <span>•</span>
                                                    <span>{mistri.experienceYears} বছর অভিজ্ঞতা</span>
                                                </div>
                                                <h3 className="text-sm font-black text-gray-900 group-hover:text-[#0E7C7B] transition-colors truncate">
                                                    {mistri.name}
                                                </h3>
                                                <p className="text-[11px] text-gray-500 truncate mt-0.5">
                                                    {mistri.address || `${mistri.upazila}, ${mistri.district}`}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Specialty Chips */}
                                        <div className="p-5 space-y-3">
                                            <div className="flex flex-wrap gap-1.5">
                                                {mistri.specialties && mistri.specialties.map((spec, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-2.5 py-1 rounded-xl bg-teal-50/80 text-[#0E7C7B] text-[11px] font-extrabold border border-teal-100"
                                                    >
                                                        {spec}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Charge & Description */}
                                            <div className="flex items-center justify-between pt-2 text-xs">
                                                <span className="text-gray-500 font-medium">দৈনিক মজুরি:</span>
                                                <span className="font-black text-[#0E7C7B] bg-teal-50 px-2.5 py-0.5 rounded-lg">
                                                    {mistri.dailyWage ? `৳${mistri.dailyWage}` : 'আলোচনা সাপেক্ষে'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action CTAs */}
                                    <div className="p-5 pt-0 grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => {
                                                setSelectedMistri(mistri);
                                                setShowDetailModal(true);
                                            }}
                                            className="w-full py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-extrabold transition-colors flex items-center justify-center space-x-1"
                                        >
                                            <FiInfo className="w-3.5 h-3.5 text-[#0E7C7B]" />
                                            <span>বিস্তারিত</span>
                                        </button>

                                        <a
                                            href={`tel:${mistri.phone}`}
                                            className="w-full py-2.5 rounded-xl bg-[#0E7C7B] hover:bg-[#0A5C5B] text-white text-xs font-extrabold transition-colors flex items-center justify-center space-x-1 shadow-sm"
                                        >
                                            <FiPhone className="w-3.5 h-3.5" />
                                            <span>কল করুন</span>
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Modals */}
            <ElectricianFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <ElectricianDetailModal
                isOpen={showDetailModal}
                onClose={() => {
                    setShowDetailModal(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />
        </div>
    );
}
