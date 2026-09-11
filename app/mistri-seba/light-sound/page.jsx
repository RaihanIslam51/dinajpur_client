'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiVolume2, FiRadio
} from 'react-icons/fi';
import LightSoundFormModal from '../../../src/features/lightSound/components/LightSoundFormModal';
import LightSoundDetailModal from '../../../src/features/lightSound/components/LightSoundDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const LIGHT_SOUND_CATEGORIES = [
    'সকল লাইট ও সাউন্ড সেবা',
    'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
    'ডিজে পার্টি & ড্যান্স ফ্লোর সাউন্ড',
    'মাইক & সেমিনার পাবলিক এনাউন্সমেন্ট',
    'ওয়েডিং & মেহেরাফুল লাইটিং'
];

const FALLBACK_LIGHT_SOUND_LIST = [
    {
        id: 'ls_1001',
        name: 'স্মার্ট বিটস সাউন্ড & রয়্যাল লাইটিং',
        phone: '01716-223344',
        alternatePhone: '01815-556677',
        photo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
        experienceYears: 10,
        specialties: [
            'হাই-বেস ৪-ওয়ে আউটডোর সাউন্ড বক্স সেটআপ',
            'ডিজিটাল মিক্সার কনসোল ও ওয়ারলেস মাইক্রোফোন',
            'স্মোক ফগ, ফায়ার স্পার্ক ও বিম পার লাইটিং'
        ],
        dailyWage: 12000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, ডিজিটাল সাউন্ড কমপ্লেক্স (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১০ বছরের অভিজ্ঞ ওপেন এয়ার কনসার্ট, বিয়ের রিসেপশন ও সেমিনারের প্রফেশনাল সাউন্ড ইঞ্জিনিয়ারিং এবং আধুনিক স্টেজ লাইটিং টিম।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'ls_1002',
        name: 'মেসার্স ডাইনামিক ডিজে সাউন্ড & ড্যান্স ফ্লোর',
        phone: '01727-667788',
        alternatePhone: '01916-889900',
        photo: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডিজে পার্টি & ড্যান্স ফ্লোর সাউন্ড',
        experienceYears: 7,
        specialties: [
            'মেহেদী রাত ও বার্থডে পার্টির ডিজে সেটআপ',
            'এলইডি ড্যান্স ফ্লোর ম্যাট ও লেজার থিম লাইটিং',
            'অটোমেটিক জেনারেটর পাওয়ার সাপোর্ট'
        ],
        dailyWage: 8000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, ডিজে মিউজিক জোন, দিনাজপুর সদর',
        isAvailable: true,
        description: 'গায়ে হলুদ, মেহেদি রাত ও পিকনিকের জন্য হাই-ভলিউম সাউন্ড সিস্টেম, ডিজে কনসোল এবং কালারফুল লেজার ড্যান্স ফ্লোর লাইটিং।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1003',
        name: 'বীরগঞ্জ ভয়েস সাউন্ড & অটো ইলেকট্রনিক্স',
        phone: '01836-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মাইক & সেমিনার পাবলিক এনাউন্সমেন্ট',
        experienceYears: 8,
        specialties: [
            'ওয়াজ মাহফিল, মিটিং ও ইসলামিক সাংস্কৃতিক অনুষ্ঠান',
            'ইউনিট হরন মাইক, স্ট্যান্ড মাইক ও ডিজিটাল এমপ্লিফায়ার',
            'জরুরি পাওয়ার জেনারেটর সার্ভিস'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বিজয় চত্বর, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে পাবলিক সেমিনার, সমাবেশ ও ধর্মীয় ওয়াজ মাহফিলের স্বচ্ছ স্পিকার ও মাইক সরবরাহ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1004',
        name: 'পার্বতীপুর সাউন্ড ভিশন & আলোকসজ্জা',
        phone: '01747-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওয়েডিং & মেহেরাফুল লাইটিং',
        experienceYears: 12,
        specialties: [
            'বিয়ের তোরণ ও স্টেজের প্রিমিয়াম মরিচ বাতি লাইটিং',
            'এলইডি স্টেজ ব্যাকড্রপ ওয়াল লাইট',
            'হেভি বেস স্পিকার ও ওয়েটার পিএ সিস্টেম'
        ],
        dailyWage: 10000,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল বাসস্ট্যান্ড, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর রেলওয়ে জংশন এলাকা ও জেলাব্যাপী বড় সামাজিক ইভেন্টের সাউন্ড ও ব্লেজিং লাইট প্রোভাইডার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1005',
        name: 'ফুলবাড়ী সুপার বিটস সাউন্ড সিস্টেম',
        phone: '01920-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
        experienceYears: 6,
        specialties: [
            'সাংস্কৃতিক অনুষ্ঠান ও বার্ষিক ক্রীড়া প্রতিযোগিতা মাইকিং',
            'হাই-পাওয়ার এমপ্লিফায়ার উইথ অডিও মিক্সার',
            'স্পটলাইট ও ব্লেজার বাতি সেটআপ'
        ],
        dailyWage: 6000,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, সুপার সাউন্ড, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে কনসার্ট, মেলা ও সামাজিক অনুষ্ঠানের উচ্চমানের অডিও স্পিকার সাউন্ড সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1006',
        name: 'নবাবগঞ্জ উৎসব লাইটিং & ডিজে ল্যাব',
        phone: '01728-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডিজে পার্টি & ড্যান্স ফ্লোর সাউন্ড',
        experienceYears: 5,
        specialties: [
            'হলুদ সন্ধ্যা ডিজে বক্স ও বিট লাইট',
            'স্মোক ফগ ও বাবল মেশিন ডেকোরেশন',
            'পোর্টাবল জেনারেটর সার্ভিস'
        ],
        dailyWage: 5500,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে পারিবারিক হলুদ সন্ধ্যা, আকিকা ও বার্থডে পার্টির সাশ্রয়ী ডিজে ও লাইটিং সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1007',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ মেগাসাউন্ড & এলইডিক্স',
        phone: '01839-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
        experienceYears: 9,
        specialties: [
            'বিশাল স্টেজ সাউন্ড মনিটর ও সাব-উফার',
            'মুভিং হেড পার লাইট ও লেজার বিম',
            'সাউন্ড প্রফেশনাল সাউন্ড ক্রু টিম'
        ],
        dailyWage: 9000,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে স্টেজের আধুনিক মুভিং হেড বাতি, ফগ মেশিন ও কনসার্ট লেভেল ক্রিস্টাল ক্লিয়ার সাউন্ড।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1008',
        name: 'চিরিরবন্দর মেগামাইক & সাউন্ড সার্ভিস',
        phone: '01929-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মাইক & সেমিনার পাবলিক এনাউন্সমেন্ট',
        experienceYears: 8,
        specialties: [
            'রাজনৈতিক সমাবেশ, ওয়াজ ও সরকারি অনুষ্ঠান মাইক',
            'ব্যাটারি ব্যাকআপ উইথ এমপ্লিফায়ার মাইক',
            'জরুরি প্রচারের মাইকিং হর্ন'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দর ও রাণীরবন্দরে যেকোনো বড় জনসভা বা ধর্মীয় অনুষ্ঠানের স্বচ্ছ মাইকিং সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1009',
        name: 'ঘোড়াঘাট রয়্যাল বিটস & লাইট ল্যাব',
        phone: '01740-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওয়েডিং & মেহেরাফুল লাইটিং',
        experienceYears: 10,
        specialties: [
            'বিয়ের গেট ও শামিয়ানা লাইটিং ঝালর',
            'ডান্স লাইট ও ফ্লাশ কালার ল্যাম্প',
            'ডিজিটাল মনিটর অডিও স্পিকার'
        ],
        dailyWage: 7000,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে বিয়ে ও ধর্মীয় সুন্নতে খাতনার মনকাড়া কালার লাইটিং এবং সাউন্ড বক্স সরবরাহ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1010',
        name: 'কাহারোল ডিজিটাল সাউন্ড পয়েন্ট',
        phone: '01850-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কনসার্ট & স্টেজ সাউন্ড সিস্টেম',
        experienceYears: 7,
        specialties: [
            'পিকনিক ও মিউজিক পার্টির হাই-বেস স্পিকার',
            'করলেস মাইক ও ব্লুটুথ অডিও স্টেশন',
            'জেনারেটর ব্যাকআপ'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে ঘরোয়া মিউজিক পার্টি, পিকনিক ও বিয়ের ডেকোরেশন সাউন্ড সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'ls_1011',
        name: 'খানসামা পারফেক্ট সাউন্ড & লাইট হাউজ',
        phone: '01940-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডিজে পার্টি & ড্যান্স ফ্লোর সাউন্ড',
        experienceYears: 6,
        specialties: [
            'গায়ে হলুদ রাতের ডিজে স্পিকার সেটআপ',
            'স্মোক ফগ ও বাবল মেশিন এডিফেক্ট',
            'স্টেজের পার লাইট ও বিম লাইট'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা নতুন বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'খানসামায় আনন্দঘন গায়ে হলুদ ও জন্মদিনের জমকালো লাইটিং ও ডিজে সাউন্ড।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function LightSoundPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_LIGHT_SOUND_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল লাইট ও সাউন্ড সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchLightSounds = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/light-sound?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_LIGHT_SOUND_LIST);
        } catch (err) {
            setMistriList(FALLBACK_LIGHT_SOUND_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLightSounds();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/light-sound`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর নাম প্রদর্শিত হবে।');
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
            (mistri.serviceType && mistri.serviceType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল লাইট ও সাউন্ড সেবা' || mistri.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-cyan-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-cyan-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>লাইট ও সাউন্ড প্রদানকারী হিসেবে যুক্ত হন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-cyan-950 via-blue-950 to-indigo-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiVolume2 className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল লাইট, সাউন্ড ও ডিজে সিস্টেম ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        কনসার্ট, ডিজে পার্টি & সেমিনার সাউন্ড ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, গায়ে হলুদ, ওপেন এয়ার কনসার্ট, ডিজে পার্টি, সেমিনার ও মাহফিলের হাই-বেস সাউন্ড বক্স ও থিম লাইটিং অপারেটরদের সাথে কথা বলুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা সাউন্ড/ডিজে লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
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
                        {LIGHT_SOUND_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-cyan-900 text-white shadow-md'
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
                        <span>উপলব্ধ লাইট ও সাউন্ড প্রদানকারী তালিকা</span>
                        <span className="bg-cyan-100 text-cyan-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Light Sound Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">লাইট ও সাউন্ড তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiVolume2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো লাইট ও সাউন্ড প্রদানকারী পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-800 text-[10px] font-black border border-cyan-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-cyan-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-cyan-700 truncate">
                                                {mistri.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-cyan-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ সেবা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {mistri.specialties && mistri.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {mistri.specialties && mistri.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-cyan-50 text-cyan-800 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-cyan-600 w-3.5 h-3.5" />
                                            <span>রেন্টাল চার্জ (শুরু):</span>
                                        </span>
                                        <span className="font-extrabold text-cyan-900 bg-cyan-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <LightSoundFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <LightSoundDetailModal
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
