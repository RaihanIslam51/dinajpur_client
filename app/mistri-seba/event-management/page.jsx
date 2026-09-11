'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiAward, FiDollarSign, FiCalendar
} from 'react-icons/fi';
import EventManagementFormModal from '../../../src/features/eventManagement/components/EventManagementFormModal';
import EventManagementDetailModal from '../../../src/features/eventManagement/components/EventManagementDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const EVENT_CATEGORIES = [
    'সকল ইভেন্ট সেবা',
    'ওয়েডিং ডেকোরেশন ও স্টেজ',
    'হলুদ সন্ধ্যা ও মেহেদি ডেকর',
    'করপোরেট সেমিনার ও লাইটিং',
    'বার্থডে ও বেবি শাওয়ার ডেকোরেশন',
    'সাউন্ড সিস্টেম ও এলইডি স্ক্রিন',
    'ক্যাটরিং ও অল-ইন-ওয়ান প্ল্যানিং',
    'প্যান্ডেল ও গেট সাজসজ্জা'
];

const FALLBACK_EVENT_LIST = [
    {
        id: 'ev_1001',
        name: 'মোঃ রফিকুল ইসলাম (রয়েল ইভেন্ট প্ল্যানারস & স্টেজ ডেকর)',
        phone: '01712-998877',
        alternatePhone: '01815-112233',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80',
        eventType: 'ওয়েডিং ডেকোরেশন ও স্টেজ',
        experienceYears: 10,
        specialties: [
            'বিয়ের রয়্যাল স্টেজ ও ৩ডি লাইটিং প্যান্ডেল',
            'হলুদ সন্ধ্যা ফ্লাওয়ার ব্যাকড্রপ সেটআপ',
            'ভিআইপি ডাইনিং টেবিল ও চেয়ার কভার'
        ],
        dailyWage: 15000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, রয়্যাল টাওয়ার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১০ বছরের অভিজ্ঞ ভিআইপি ওয়েডিং ও কর্পোরেট ইভেন্ট টিম। আধুনিক আলো ও তাজা ফুলের গেইট, স্টেজ ও মণ্ডপ সজ্জা।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'ev_1002',
        name: 'মেসার্স গোলাপ ইভেন্ট ম্যানেজমেন্ট & মেহেদি আর্ট',
        phone: '01725-334455',
        alternatePhone: '01914-667788',
        photo: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80',
        eventType: 'হলুদ সন্ধ্যা ও মেহেদি ডেকর',
        experienceYears: 7,
        specialties: [
            'ঐতিহ্যবাহী হলুদ সন্ধ্যা ও কাঁচা ফুলের অলংকার',
            'ব্যান্ড ও সানাই বাদ্য দল বুকিং',
            'মেহেদি উৎসব ক্যানোপি থিম ডেকর'
        ],
        dailyWage: 8000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, গোলাপ ইভেন্ট হাউজ, দিনাজপুর সদর',
        isAvailable: true,
        description: 'গায়ে হলুদ, মেহেদি রাত ও ব্রাইডাল এন্ট্রি স্পেশাল ডেকোরেশন সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1003',
        name: 'স্মার্ট ইভেন্টস & সাউন্ড সিস্টেম প্রোভাইডার',
        phone: '01831-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
        eventType: 'সাউন্ড সিস্টেম ও এলইডি স্ক্রিন',
        experienceYears: 8,
        specialties: [
            'কনসার্ট ও মিটিং হাই-বেস সাউন্ড সিস্টেম',
            'ইনডোর ও আউটডোর এলইডি স্ক্রিন প্রজেকশন',
            'ফায়ারওয়ার্কস ও স্মোক এডিফেক্ট লাইট'
        ],
        dailyWage: 12000,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বিজয় চত্বর, স্মার্ট ইভেন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ ও পার্শ্ববর্তী এলাকায় সাংস্কৃতিক অনুষ্ঠান, কনসার্ট ও বিয়ের সাউন্ড-এলইডি সেটআপ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1004',
        name: 'মোঃ আজাহার আলী (করপোরেট ও সেমিনার আয়োজক)',
        phone: '01741-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80',
        eventType: 'করপোরেট সেমিনার ও লাইটিং',
        experienceYears: 12,
        specialties: [
            'অফিসিয়াল মিটিং, এজিএম ও মেলা প্যান্ডেল',
            'প্রজেকশন, পিএ সিস্টেম ও ব্যাজ ম্যানেজমেন্ট',
            'ভিআইপি ডাইনিং ও গেস্ট আপ্যায়ন'
        ],
        dailyWage: 20000,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল বাসস্ট্যান্ড, পারফেক্ট ম্যানেজমেন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর বড়পুকুরিয়া ও জেলাব্যাপী করপোরেট কনফারেন্স, এজিএম ও মেলা ব্যবস্থাপনায় অভিজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1005',
        name: 'হ্যাপি বার্থডে ও কিডস পারফেক্ট ইভেন্টস',
        phone: '01918-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80',
        eventType: 'বার্থডে ও বেবি শাওয়ার ডেকোরেশন',
        experienceYears: 5,
        specialties: [
            'বেলুন আর্চ, কাস্টম ব্যাকড্রপ ও কার্টুন থিম',
            'ম্যাজিক শো ও পপকর্ন/ক্যান্ডি ফ্লস স্টল',
            'কেক কাটিং স্টেজ ও ফটো বুথ'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মীরজাপুর মোড়, হ্যাপি কিডস শপ, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বাচ্চাদের জন্মদিনের রঙিন বেলুন ও কার্টুন থিম সাজসজ্জা এবং বিনোদনমূলক ইভেন্ট কভারেজ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1006',
        name: 'মেসার্স উৎসব ইভেন্ট ডেকোরেটরস',
        phone: '01719-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
        eventType: 'প্যান্ডেল ও গেট সাজসজ্জা',
        experienceYears: 15,
        specialties: [
            'ওয়াটারপ্রুফ বিশাল প্যান্ডেল ও শেড নির্মাণ',
            'আলোকসজ্জা ও এন্ট্রি রয়েল গেইট',
            'প্লাস্টিক ভিআইপি চেয়ার ও সোফা ভাড়া'
        ],
        dailyWage: 18000,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, উৎসব ডেকোরেটরস, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে যে কোনো বড় সামাজিক ও ধর্মীয় অনুষ্ঠানের সুবিশাল প্যান্ডেল, সাউন্ড ও ডেকোরেশন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1007',
        name: 'মোঃ সোহেল রানা (অল-ইন-ওয়ান ক্যাটরিং & ইভেন্ট)',
        phone: '01822-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
        eventType: 'ক্যাটরিং ও অল-ইন-ওয়ান প্ল্যানিং',
        experienceYears: 9,
        specialties: [
            'খাবার পরিবেশন ও বাবুর্চি সমন্বয়',
            'হল ডেকোরেশন, এসি সাউন্ড ও ওয়েটার টিম',
            'ফটোগ্রাফি ও ভিডিও সমন্বয় সার্ভিস'
        ],
        dailyWage: 25000,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার, সোহেল ইভেন্টস, দিনাজপুর',
        isAvailable: true,
        description: 'বিয়ে ও রিসেপশনের প্যান্ডেল, ডেকোরেশন ও ক্যাটরিং খাবার এক ছাদের নিচে সম্পূর্ণ সমাধান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1008',
        name: 'ম্যাজিক ডেকর & লাইটিং হাউজ',
        phone: '01912-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
        eventType: 'ওয়েডিং ডেকোরেশন ও স্টেজ',
        experienceYears: 6,
        specialties: [
            'এলইডি মরিচ বাতি লাইটিং ডেকোরেশন',
            'ফ্লাওয়ার বোর্ডার ও লেজার ফগ এডিফেক্ট',
            'আকিকা ও ওয়ালিমা ব্রাইডাল ওয়েটিং এরিয়া'
        ],
        dailyWage: 10000,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, ম্যাজিক ডেকর, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দর ও রাণীরবন্দরে আধুনিক মরিচ বাতি ও লাইটিং ডেকোরেশন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1009',
        name: 'মেসার্স ড্রিমল্যান্ড ইভেন্ট সলিউশনস',
        phone: '01736-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80',
        eventType: 'করপোরেট সেমিনার ও লাইটিং',
        experienceYears: 8,
        specialties: [
            'পাবলিক সভা ও রাজনৈতিক সমাবেশের মঞ্চ ও মাইক',
            'সংস্কৃতিক অনুষ্ঠান ও নাটক প্যান্ডেল',
            'প্রিন্ট ব্যানার ও স্টেজ ফ্রেমিং'
        ],
        dailyWage: 14000,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড, ড্রিমল্যান্ড ইভেন্টস, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে বড় সভা, সাংস্কৃতিক ইভেন্ট ও বার্ষিক ক্রীড়া প্রতিযোগিতার মঞ্চ তৈরি ও সাউন্ড সেটআপ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1010',
        name: 'মোঃ খোরশেদ আলম (গ্রামীন ও ঐতিহ্যবাহী ইভেন্ট প্ল্যানার)',
        phone: '01855-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80',
        eventType: 'প্যান্ডেল ও গেট সাজসজ্জা',
        experienceYears: 11,
        specialties: [
            'কমিউনিটি সেন্টারের সম্পূর্ণ ফার্নিচার ও সাজসজ্জা',
            'ঐতিহ্যবাহী তোরণ ও শামীয়ানা টাঙ্গানো',
            'হাত ধোয়ার বেসিন ও ডাইনিং ক্রকারি সরবরাহ'
        ],
        dailyWage: 9000,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, ঐতিহ্য ডেকোরেশন, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে সাশ্রয়ী মূল্যে শামীয়ানা, বাঁশের তোরণ ও সম্পূর্ণ ভোজসভার সজ্জা সরঞ্জাম।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ev_1011',
        name: 'কাহারোল ডিজিটাল ইভেন্টস & সাউন্ড',
        phone: '01768-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
        eventType: 'সাউন্ড সিস্টেম ও এলইডি স্ক্রিন',
        experienceYears: 7,
        specialties: [
            'ডিজে ড্যান্স ফ্লোর লাইট ও সাউন্ড বক্স',
            'মেহেদি রাতের মিউজিক পার্টি সেটআপ',
            'মাইক ও জেনারেটর সার্ভিস'
        ],
        dailyWage: 6000,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, ডিজিটাল সাউন্ড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোল এলাকায় মেহেদী রাত, পিকনিক ও মিউজিক পার্টির উচ্চমানের সাউন্ড ও লাইট।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function EventManagementPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_EVENT_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ইভেন্ট সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchEventPlanners = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/event-management?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_EVENT_LIST);
        } catch (err) {
            setMistriList(FALLBACK_EVENT_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEventPlanners();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/event-management`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর প্রদর্শিত হবে।');
                setIsFormOpen(false);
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

    const filteredList = mistriList.filter(mistri => {
        const matchesSearch = 
            mistri.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            mistri.phone.includes(searchTerm) ||
            (mistri.eventType && mistri.eventType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ইভেন্ট সেবা' || mistri.eventType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-rose-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-rose-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-rose-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-rose-800 hover:bg-rose-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>ইভেন্ট প্ল্যানার হিসেবে যুক্ত হন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-rose-950 via-pink-950 to-rose-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiCalendar className="w-4 h-4 text-pink-300" />
                        <span>দিনাজপুর জেলা ইভেন্ট ম্যানেজমেন্ট & ডেকোরেশন ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ওয়েডিং স্টেজ, হলুদ ডেকর & সাউন্ড ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-pink-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, গায়ে হলুদ, বার্থডে পার্টি, করপোরেট সেমিনার ও সাউন্ড-লাইটিং এর অভিজ্ঞ ইভেন্ট প্ল্যানারদের সাথে সরাসরি কথা বলুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা স্টেজ/লাইটিং লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-md cursor-pointer"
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
                        {EVENT_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-rose-900 text-white shadow-md'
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
                        <span>উপলব্ধ ইভেন্ট প্ল্যানার তালিকা</span>
                        <span className="bg-rose-100 text-rose-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Event Planners */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-rose-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ইভেন্ট প্ল্যানার তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiCalendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ইভেন্ট প্ল্যানার পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredList.map((mistri) => (
                            <div 
                                key={mistri.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 text-[10px] font-black border border-rose-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-rose-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-rose-700 truncate">
                                                {mistri.eventType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-rose-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষজ্ঞতা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {mistri.specialties && mistri.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {mistri.specialties && mistri.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-rose-50 text-rose-800 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-rose-600 w-3.5 h-3.5" />
                                            <span>আনুমানিক বাজেট:</span>
                                        </span>
                                        <span className="font-extrabold text-rose-900 bg-rose-50 px-2.5 py-1 rounded-xl">
                                            {mistri.dailyWage ? `৳${mistri.dailyWage}` : 'আলোচনা সাপেক্ষে'}
                                        </span>
                                    </div>
                                </div>

                                {/* Card Footer Actions */}
                                <div className="p-4 bg-gray-50/80 border-t border-gray-100 grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => {
                                            setSelectedMistri(mistri);
                                            setIsDetailOpen(true);
                                        }}
                                        className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-100 text-gray-800 text-xs font-bold border border-gray-200 transition-colors"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>

                                    <a
                                        href={`tel:${mistri.phone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <EventManagementFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <EventManagementDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedMistri(null);
                }}
                mistri={selectedMistri}
            />
        </div>
    );
}
