'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiSmile, FiBriefcase
} from 'react-icons/fi';
import DecoratorFormModal from '../../../src/features/decorator/components/DecoratorFormModal';
import DecoratorDetailModal from '../../../src/features/decorator/components/DecoratorDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const DECORATOR_CATEGORIES = [
    'সকল ডেকোরেটর সেবা',
    'ওয়েডিং & শামিয়ানা ডেকোরেটর',
    'গেট & ফ্লাওয়ার আর্চ ডেকোরেটর',
    'মরিচ বাতি & আলোকসজ্জা',
    'প্যান্ডেল, চেয়ার & স্টেজ সরবরাহ'
];

const FALLBACK_DECORATOR_LIST = [
    {
        id: 'dec_1001',
        name: 'মোঃ রফিকুল ইসলাম (রয়েল ডেকোরেটরস & শামিয়ানা)',
        phone: '01715-112233',
        alternatePhone: '01814-445566',
        photo: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'ওয়েডিং & শামিয়ানা ডেকোরেটর',
        experienceYears: 12,
        specialties: [
            'বিয়ের রয়্যাল স্টেজ ও রাজকীয় গেট তোরণ',
            'ওয়াটারপ্রুফ মেগা প্যান্ডেল ও পলিথিন শামিয়ানা',
            'ভিআইপি সোফা, প্লাস্টিক চেয়ার ও ফ্যান ভাড়া'
        ],
        dailyWage: 8000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'চারু বাবুর মোড়, রয়্যাল ডেকোরেটরস গলি, দিনাজপুর সদর',
        isAvailable: true,
        description: '১২ বছরের অভিজ্ঞ ডেকোরেশন ও প্যান্ডেল টিম। বিয়ে, রিসেপশন, ওয়াজ মাহফিল ও সরকারি মেলার প্যান্ডেল তৈরিতে নির্ভরযোগ্য নাম।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'dec_1002',
        name: 'মেসার্স গোলাপ লাইটিং & ডেকোরেশন হাউজ',
        phone: '01726-556677',
        alternatePhone: '01915-778899',
        photo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'মরিচ বাতি & আলোকসজ্জা',
        experienceYears: 9,
        specialties: [
            'এলইডি মরিচ বাতি ঝালর ও গেট আলোকসজ্জা',
            'লেজার ফগ, ফায়ারওয়ার্কস ও কালার লাইট সেটআপ',
            'জেনারেটর উইথ মেটাল হ্যালাইড লাইট'
        ],
        dailyWage: 6000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, গোলাপ মার্কেট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বিয়ের বাড়ীর তোরণ ও সড়ক লাইটিং ডেকোরেশনে অত্যন্ত বিশ্বস্ত কালারফুল মরিচ বাতি সাপ্লাই।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1003',
        name: 'বীরগঞ্জ ফ্লাওয়ার আর্চ & গেইট সাজসজ্জা',
        phone: '01835-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'গেট & ফ্লাওয়ার আর্চ ডেকোরেটর',
        experienceYears: 7,
        specialties: [
            'তাজা রজনীগন্ধা ও গোলাপ ফুলের রাজকীয় গেইট',
            'গায়ে হলুদ ফ্লাওয়ার ব্যাকড্রপ থিম',
            'কার ডেকোরেশন উইথ তাজা ফুল'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পুরানো বাসস্ট্যান্ড সংলগ্ন, দিনাজপুর',
        isAvailable: true,
        description: 'কাঁচা তাজা ফুল ও কালারফুল কাপড়ের সমন্বয়ে আকর্ষণীয় এন্ট্রি তোরণ সাজিয়ে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1004',
        name: 'পার্বতীপুর মেগা প্যান্ডেল & ফার্নিচার রেন্টাল',
        phone: '01746-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'প্যান্ডেল, চেয়ার & স্টেজ সরবরাহ',
        experienceYears: 15,
        specialties: [
            'বিশাল আয়তনের বাঁশের তোরণ ও শামীয়ানা',
            '১০০০+ প্লাস্টিক চেয়ার, টেবিল ও টেবিল কভার',
            'ডাইনিং ক্রকারি ও হাত ধোয়ার বেসিন সেটআপ'
        ],
        dailyWage: 10000,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল বাসস্ট্যান্ড, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর ও আশপাশের যেকোনো সামাজিক ভোজের চেয়ার, টেবিল, সামিয়ানা ও ক্রোকারিজ সরবরাহ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1005',
        name: 'ফুলবাড়ী ড্রিম ডেকোরেটরস & ইভেন্ট গেইট',
        phone: '01919-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'ওয়েডিং & শামিয়ানা ডেকোরেটর',
        experienceYears: 8,
        specialties: [
            'বরের স্টেজ ও আকিকা ফ্রেম ডেকোরেশন',
            'রঙিন কাপড়ের ফ্যান ডেকোরেশন',
            'স্টেজ কার্পেট ও রেড কার্পেট ওয়ে'
        ],
        dailyWage: 5500,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ড্রিম ডেকোরেটরস, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে আধুনিক থিম স্টেজ, গেইট ও সাশ্রয়ী মূল্যে ডেকোরেশন আইটেম ভাড়া দেওয়া হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1006',
        name: 'নবাবগঞ্জ উৎসব ডেকোরেশন ল্যাব',
        phone: '01727-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'প্যান্ডেল, চেয়ার & স্টেজ সরবরাহ',
        experienceYears: 6,
        specialties: [
            'জন্মদিন ও বাচ্চার আকিকা বেলুন আর্চ',
            'হাই-বেস পেপ বাদ্য ও লাইটিং তোরণ',
            'সামাজিক সভার সাউন্ড মিক্সার ও মাইক'
        ],
        dailyWage: 4000,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ কাঁচাবাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ এলাকায় বিয়ে, সুন্নতে খাতনা ও বার্থডে পার্টির সাশ্রয়ী প্যান্ডেল ও ডেকোরেশন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1007',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ রাজপ্রাসাদ ডেকোরেটর',
        phone: '01838-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'ওয়েডিং & শামিয়ানা ডেকোরেটর',
        experienceYears: 10,
        specialties: [
            'রাজকীয় ৩ডি ওয়েডিং স্টেজ উইথ থিম লাইট',
            'প্যান্ডেল ওয়াটারপ্রুফ শামিয়ানা ফ্রেমিং',
            'ভিআইপি ডাইনিং চেয়ার ও সোফা সার্ভিস'
        ],
        dailyWage: 7500,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার প্রধান সড়ক, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জ শহরের অন্যতম জনপ্রিয় ডেকোরেশন মাস্টার। বিয়ে ও সুন্নতে খাতনার সুন্দর স্টেজ তৈরি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1008',
        name: 'চিরিরবন্দর লাইটিং & মরিচ বাতি পয়েন্ট',
        phone: '01928-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'মরিচ বাতি & আলোকসজ্জা',
        experienceYears: 7,
        specialties: [
            'বাড়ির চারপাশের মরিচ বাতি দিয়ে সাজসজ্জা',
            'এলইডি চেইন বাতি ও স্পটলাইট',
            'জেনারেটর ব্যাকআপ ও ইলেক্ট্রিক তার সেটআপ'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দর ও রাণীরবন্দরে বিয়ের বাড়ির চারপাশে ঝকমকে আলোকসজ্জা এবং মরিচ বাতি সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1009',
        name: 'ঘোড়াঘাট ঐতিহ্য ডেকোরেটরস & সাউন্ড',
        phone: '01739-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'প্যান্ডেল, চেয়ার & স্টেজ সরবরাহ',
        experienceYears: 11,
        specialties: [
            'বাঁশের তৈরি ঐতিহ্যবাহী বিশাল গেট',
            'ডাইনিং টেবিল, গ্লাস ও প্লেট রেন্টাল',
            'মঞ্চের পেছনের কাস্টম ব্যানার ফ্রেম'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে ১১ বছর ধরে বিশ্বস্ততার সাথে শামিয়ানা, বাঁশের তোরণ ও ভোজসভার সামগ্রী ভাড়া দিচ্ছি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1010',
        name: 'কাহারোল সিটি ডেকোরেটরস',
        phone: '01849-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'ওয়েডিং & শামিয়ানা ডেকোরেটর',
        experienceYears: 8,
        specialties: [
            'হলুদ ও বিয়ের আধুনিক কালার ডেকোরেশন',
            'প্লাস্টিক চেয়ার ও ভিআইপি বসার ব্যবস্থা',
            'প্যাডেল ফ্যান ও এয়ার কুলার ফ্রেম'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে ঘরোয়া অনুষ্ঠান ও ডেকোরেশন প্যান্ডেলের জন্য প্রফেশনাল কারিগর দল।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'dec_1011',
        name: 'খানসামা পারফেক্ট ফ্লাওয়ার & লাইট ডেকোরেশন',
        phone: '01939-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80',
        decoratorType: 'গেট & ফ্লাওয়ার আর্চ ডেকোরেটর',
        experienceYears: 6,
        specialties: [
            'আর্টিফিশিয়াল ও রিয়েল ফ্লাওয়ার কম্বো গেট',
            'মেহেদী নাইট স্পেশাল ডেকোরেশন স্টেজ',
            'বর-কনে কার ডেকোরেশন সার্ভিস'
        ],
        dailyWage: 4000,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা নতুন বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'খানসামায় বিয়ের কার সাজানো ও মেহেদি রাতের তাজা ফুলের ব্যাকড্রপ সাজসজ্জা।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function DecoratorPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_DECORATOR_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ডেকোরেটর সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchDecorators = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/decorator?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_DECORATOR_LIST);
        } catch (err) {
            setMistriList(FALLBACK_DECORATOR_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDecorators();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/decorator`, {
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
            (mistri.decoratorType && mistri.decoratorType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ডেকোরেটর সেবা' || mistri.decoratorType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-amber-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-amber-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-amber-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-amber-800 hover:bg-amber-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>ডেকোরেটর হিসেবে যুক্ত হন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-amber-950 via-orange-950 to-amber-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiSmile className="w-4 h-4 text-amber-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল ডেকোরেটর ও প্যান্ডেল কারিগর ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ওয়েডিং স্টেজ, গেট তোরণ & মরিচ বাতি ডেকোরেটর
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-amber-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ের রাজকীয় প্যান্ডেল, গেট তোরণ, গায়ে হলুদ স্টেজ, তাজা ফুলের আর্চ ও মরিচ বাতি লাইটিং ডেকোরেটরদের সাথে সরাসরি কথা বলুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা তোরণ/লাইটিং ইত্যাদি লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md cursor-pointer"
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
                        {DECORATOR_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-amber-900 text-white shadow-md'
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
                        <span>উপলব্ধ ডেকোরেটর তালিকা</span>
                        <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Decorators */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ডেকোরেটর তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiSmile className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ডেকোরেটর পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[10px] font-black border border-amber-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-amber-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-amber-700 truncate">
                                                {mistri.decoratorType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-amber-600 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-amber-50 text-amber-800 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-amber-600 w-3.5 h-3.5" />
                                            <span>সার্ভিস চার্জ (শুরু):</span>
                                        </span>
                                        <span className="font-extrabold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <DecoratorFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <DecoratorDetailModal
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
