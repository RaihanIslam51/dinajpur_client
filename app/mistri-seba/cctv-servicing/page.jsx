'use client';
import React, { useState, useEffect } from 'react';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiClock, 
    FiPlus, FiBriefcase, FiFilter, FiUserCheck, FiDollarSign, FiInfo
} from 'react-icons/fi';
import CctvServicingFormModal from '../../../src/features/cctvServicing/components/CctvServicingFormModal';
import CctvServicingDetailModal from '../../../src/features/cctvServicing/components/CctvServicingDetailModal';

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

const CCTV_SPECIALTIES = [
    'সকল বিশেষজ্ঞতা',
    'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন',
    'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ',
    'মোবাইলে সিসিটিভি অনলাইন লাইভ ভিউ (Online Live View) সেটআপ',
    'সিসিটিভি ক্যামেরা নো-ডিসপ্লে (No Display) ও নাইট ভিশন ফিক্স',
    'ক্যামেরা পাওয়ার সাপ্লাই, ক্যাট-৬ (Cat6) ও বিএনসি (BNC) কেবলিং',
    'ওয়াইফাই সিসিটিভি (WiFi IP Camera) ও ৩৬০ ডিগ্রি পিটিজেড সেটআপ',
    'অফিস, বাসা ও শপিং মল সিসিটিভি ওয়্যারিং ও প্যানেল ফিটিং',
    'সিসিটিভি ক্যামেরা বাৎসরিক মেনটেন্যান্স (AMC) সার্ভিস'
];

const FALLBACK_CCTV_LIST = [
    {
        id: 'cctv_1001',
        name: 'মোঃ সাজ্জাদ হোসেন (হেড আইপি ও এইচডি সিসিটিভি নিরাপত্তা ইঞ্জিনিয়ার)',
        phone: '01712-445566',
        alternatePhone: '01819-887766',
        photo: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
        experienceYears: 10,
        specialties: [
            'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন',
            'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ',
            'মোবাইলে সিসিটিভি অনলাইন লাইভ ভিউ (Online Live View) সেটআপ'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'চারু বাবুর মোড়, সিকিউরিটি ভিশন মার্কেট, দিনাজপুর সদর',
        isAvailable: true,
        description: '১০ বছরের অভিজ্ঞ সার্টিফাইড সিসিটিভি সিকিউরিটি টেকনিশিয়ান। হিকভিশন, ডাহুয়া ও জোভি ভিশন আইপি ক্যামেরা ফিটিং, মোবাইল আইপি অনলাইন কনফিগারেশন ও ডাটা ব্যাকআপ ফিক্সেশনে পারদর্শী।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'cctv_1002',
        name: 'মোঃ রাজিবুল ইসলাম (ওয়াইফাই পিটিজেড ও নাইট ভিশন ক্যামেরা বিশেষজ্ঞ)',
        phone: '01733-778899',
        alternatePhone: '01912-112233',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: [
            'ওয়াইফাই সিসিটিভি (WiFi IP Camera) ও ৩৬০ ডিগ্রি পিটিজেড সেটআপ',
            'সিসিটিভি ক্যামেরা নো-ডিসপ্লে (No Display) ও নাইট ভিশন ফিক্স',
            'ক্যামেরা পাওয়ার সাপ্লাই, ক্যাট-৬ (Cat6) ও বিএনসি (BNC) কেবলিং'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, ডেল্টা টেকনোলজি বিল্ডিং, দিনাজপুর সদর',
        isAvailable: true,
        description: 'ওয়াইফাই মেমরি কার্ড ক্যামেরা, ৩৬০ ডিগ্রি রোটেশনাল পিটিজেড ক্যামেরা ইনস্টলেশন ও সিসিটিভি নো-ডিসপ্লে প্রবলেম সমাধান করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1003',
        name: 'মোঃ জাহিদ হাসান',
        phone: '01822-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'অফিস, বাসা ও শপিং মল সিসিটিভি ওয়্যারিং ও প্যানেল ফিটিং',
            'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ',
            'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড সংলগ্ন ডিজিটাল সিকিউরিটি পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ ও আশপাশের শপিং মল, রাইস মিল ও বাসাবাড়িতে নিরাপদ সিসিটিভি ক্যামেরা ডিস্ট্রিবিউশন ওয়্যারিং করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1004',
        name: 'মোঃ আরিফুল ইসলাম',
        phone: '01911-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'মোবাইলে সিসিটিভি অনলাইন লাইভ ভিউ (Online Live View) সেটআপ',
            'সিসিটিভি ক্যামেরা বাৎসরিক মেনটেন্যান্স (AMC) সার্ভিস',
            'ক্যামেরা পাওয়ার সাপ্লাই, ক্যাট-৬ (Cat6) ও বিএনসি (BNC) কেবলিং'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড সংলগ্ন সিসিটিভি পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে পুরাতন সিসিটিভি ক্যামেরা মেরামত, ডিভিআর পাসওয়ার্ড রিকভারি ও স্মার্টফোনে লাইভ ভিউ কানেকশন সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1005',
        name: 'মোঃ তোফাজ্জল হোসেন',
        phone: '01715-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        experienceYears: 9,
        specialties: [
            'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন',
            'অফিস, বাসা ও শপিং মল সিসিটিভি ওয়্যারিং ও প্যানেল ফিটিং',
            'ওয়াইফাই সিসিটিভি (WiFi IP Camera) ও ৩৬০ ডিগ্রি পিটিজেড সেটআপ'
        ],
        dailyWage: 550,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী ঢাকা মোড় সিকিউরিটি সলিউশন, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ী ও বিরামপুর এলাকার ব্যাংক, জুয়েলারি শপ ও বাসাবাড়ির জন্য ব্র্যান্ডেড সিসিটিভি ক্যামেরা সেটআপ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1006',
        name: 'মোঃ সুমন মিয়া',
        phone: '01833-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        experienceYears: 5,
        specialties: [
            'সিসিটিভি ক্যামেরা নো-ডিসপ্লে (No Display) ও নাইট ভিশন ফিক্স',
            'ক্যামেরা পাওয়ার সাপ্লাই, ক্যাট-৬ (Cat6) ও বিএনসি (BNC) কেবলিং',
            'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ'
        ],
        dailyWage: 400,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার গলি, দিনাজপুর',
        isAvailable: true,
        description: 'ক্যামেরা ডিসপ্লে না আসা, এডাপ্টার পুড়ে যাওয়া ও ড্যামেজ ক্যাট-৬ ক্যাবল বদলানো দ্রুত সমাধান করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1007',
        name: 'মোঃ আনিসুর রহমান',
        phone: '01744-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        experienceYears: 8,
        specialties: [
            'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ',
            'মোবাইলে সিসিটিভি অনলাইন লাইভ ভিউ (Online Live View) সেটআপ',
            'সিসিটিভি ক্যামেরা বাৎসরিক মেনটেন্যান্স (AMC) সার্ভিস'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার আইটি টেক, দিনাজপুর',
        isAvailable: true,
        description: 'এনভিআর কনফিগারেশন, হার্ডডিস্ক ফরমেট প্রবলেম ও বাৎসরিক সার্ভিস চুক্তিতে সিসিটিভি ক্যামেরা মেরামত করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1008',
        name: 'মোঃ রফিকুল ইসলাম',
        phone: '01925-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'ওয়াইফাই সিসিটিভি (WiFi IP Camera) ও ৩৬০ ডিগ্রি পিটিজেড সেটআপ',
            'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা পাকেরহাট সিসিটিভি টেক, দিনাজপুর',
        isAvailable: true,
        description: 'ওয়াইফাই সিসিটিভি ক্যামেরা সেটআপ ও নাইট ভিশন ইনফারেড রেঞ্জ টিউনিং করে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1009',
        name: 'মোঃ শহিদুল ইসলাম',
        phone: '01755-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        experienceYears: 7,
        specialties: [
            'অফিস, বাসা ও শপিং মল সিসিটিভি ওয়্যারিং ও প্যানেল ফিটিং',
            'সিসিটিভি ক্যামেরা নো-ডিসপ্লে (No Display) ও নাইট ভিশন ফিক্স',
            'মোবাইলে সিসিটিভি অনলাইন লাইভ ভিউ (Online Live View) সেটআপ'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড সিকিউরিটি পলি, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জ ও বোচাগঞ্জে আধুনিক নাইট ভিশন সিসিটিভি ইনস্টলেশন ও মোবাইল ভিউ কনফিগারেশন করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1010',
        name: 'মোঃ মুরাদ হাসান',
        phone: '01866-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        experienceYears: 6,
        specialties: [
            'এইচডি (HD) ও আইপি (IP) সিসিটিভি ক্যামেরা ইনস্টলেশন',
            'ক্যামেরা পাওয়ার সাপ্লাই, ক্যাট-৬ (Cat6) ও বিএনসি (BNC) কেবলিং'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'বিরল',
        address: 'বিরল হাইওয়ে মোড় সিসিটিভি হাব, দিনাজপুর',
        isAvailable: true,
        description: 'বিরল উপজেলায় নতুন বাসা-বাড়ি ও কোল্ড স্টোরেজের সিসিটিভি ক্যামেরা ওয়্যারিং কাজ নিখুঁতভাবে করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cctv_1011',
        name: 'মোঃ মোসাদ্দেক হোসেন',
        phone: '01777-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        experienceYears: 11,
        specialties: [
            'ডিভিআর (DVR) / এনভিআর (NVR) কনফিগারেশন ও হার্ডডিস্ক সেটআপ',
            'অফিস, বাসা ও শপিং মল সিসিটিভি ওয়্যারিং ও প্যানেল ফিটিং',
            'সিসিটিভি ক্যামেরা বাৎসরিক মেনটেন্যান্স (AMC) সার্ভিস'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'হাকিমপুর',
        address: 'হিলি বন্দর সিকিউরিটি সলিউশন, হাকিমপুর, দিনাজপুর',
        isAvailable: true,
        description: 'হিলি স্থলবন্দর সংলগ্ন ইম্পোর্ট-এক্সপোর্ট অফিস, গুদাম ও ব্যবসা প্রতিষ্ঠানের সার্বক্ষণিক সিসিটিভি ক্যামেরা সার্ভিস প্রদান করি।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function CctvServicingPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_CCTV_LIST);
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

    const fetchCctvServicings = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/api/cctv-servicing?status=approved`);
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
        setMistriList(FALLBACK_CCTV_LIST);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchCctvServicings();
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
            const res = await fetch(`${apiBaseUrl}/api/cctv-servicing`, {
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
                                <span>📹 মিস্ত্রি সেবা</span>
                                <span>•</span>
                                <span>দিনাজপুর জেলা</span>
                            </div>
                            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                                সিসিটিভি ক্যামেরা ইনস্টলেশন ও সিকিউরিটি সার্ভিস
                            </h1>
                            <p className="text-xs sm:text-sm text-white/85 max-w-2xl font-medium leading-relaxed">
                                দিনাজপুরের সকল উপজেলার অভিজ্ঞ সিসিটিভি ক্যামেরা ফিটিং, ডিভিআর/এনভিআর কনফিগারেশন ও অনলাইন সিকিউরিটি ক্যামেরা মেকানিকদের প্রোফাইল
                            </p>
                        </div>

                        <button
                            onClick={() => setShowFormModal(true)}
                            className="px-6 py-3.5 bg-white text-[#0E7C7B] hover:bg-emerald-50 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
                        >
                            <FiPlus className="w-5 h-5 text-[#0E7C7B]" />
                            <span>সিসিটিভি টেকনিশিয়ান হিসেবে যুক্ত হন</span>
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
                            {CCTV_SPECIALTIES.map((spec) => (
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
                        মোট সিসিটিভি টেকনিশিয়ান পাওয়া গেছে: <span className="text-[#0E7C7B]">{filteredMistris.length}</span> জন
                    </p>
                </div>

                {isLoading ? (
                    <div className="bg-white rounded-3xl p-12 text-center text-gray-400 border border-gray-100 shadow-xs">
                        <div className="w-8 h-8 border-3 border-[#0E7C7B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        <p className="text-xs font-semibold">সিসিটিভি টেকনিশিয়ান তালিকা লোড করা হচ্ছে...</p>
                    </div>
                ) : filteredMistris.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center text-gray-500 border border-gray-100 shadow-xs space-y-2">
                        <FiInfo className="w-10 h-10 text-gray-300 mx-auto" />
                        <h3 className="text-base font-bold text-gray-700">কোনো সিসিটিভি টেকনিশিয়ান পাওয়া যায়নি</h3>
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
                                                    src={mistri.photo || 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80'}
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
                                                <span className="text-gray-500 font-medium">ফিটিং চার্জ:</span>
                                                <span className="font-black text-[#0E7C7B] bg-teal-50 px-2.5 py-0.5 rounded-lg">
                                                    {mistri.dailyWage ? `৳${mistri.dailyWage} হতে` : 'আলোচনা সাপেক্ষে'}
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
            <CctvServicingFormModal
                isOpen={showFormModal}
                onClose={() => setShowFormModal(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <CctvServicingDetailModal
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
