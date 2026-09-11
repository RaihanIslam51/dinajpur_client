'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiEdit3
} from 'react-icons/fi';
import AlponaArtistFormModal from '../../../src/features/alponaArtist/components/AlponaArtistFormModal';
import AlponaArtistDetailModal from '../../../src/features/alponaArtist/components/AlponaArtistDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ALPONA_CATEGORIES = [
    'সকল আলপনা সেবা',
    'বিয়ের তোরণ & পিঁড়ি আলপনা',
    'পহেলা বৈশাখ & শুভ নববর্ষ আলপনা',
    'মঞ্চ & ফ্লোর ট্র্যাডিশনাল আলপনা',
    'দেয়াল চিত্র & অ্যাক্রিলিক মোটিফ'
];

const FALLBACK_ALPONA_ARTISTS = [
    {
        id: 'alp_1001',
        name: 'রঙতুলি আলপনা & চারুকলা স্টুডিও',
        phone: '01718-334455',
        alternatePhone: '01819-667788',
        photo: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিয়ের তোরণ & পিঁড়ি আলপনা',
        experienceYears: 8,
        specialties: [
            'ঐতিহ্যবাহী মেঝে চক্র ও কুলা আলপনা',
            'গায়ে হলুদের পিঁড়ি, ডাব ও কুলা মোটিফ আর্ট',
            'ওয়াটারপ্রুফ লং-লাস্টিং অ্যাক্রিলিক কালার'
        ],
        dailyWage: 4000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'চারুকলা গলি, সুইহারী, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বিবাহের রাজকীয় তোরণ, মেঝের বিশাল চক্র আলপনা ও গায়ে হলুদের পিঁড়ি ডিজাইনে ৮ বছরের অভিজ্ঞ ফাইন আর্টস শিল্পীদের দল।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'alp_1002',
        name: 'সৃজনী নববর্ষ & দেয়ালচিত্র আলপনা টিম',
        phone: '01729-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পহেলা বৈশাখ & শুভ নববর্ষ আলপনা',
        experienceYears: 10,
        specialties: [
            'পহেলা বৈশাখের বড় রাস্তা ও পার্ক আলপনা',
            'দেয়ালচিত্র ও লোকজ মোটিফ (পাখি, ফুল, মাছ)',
            'পূজা ও সাংস্কৃতিক উৎসবের পটচিত্র'
        ],
        dailyWage: 6000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'কেবি রোড, রামকৃষ্ণ মিশন এলাকা, দিনাজপুর সদর',
        isAvailable: true,
        description: 'পহেলা বৈশাখ, বসন্ত উৎসব ও পূজা প্যাণ্ডেলে বিশাল ক্যানভাস ও রাস্তায় চোখধাঁধানো ঐতিহ্যবাহী মেহেরাব ও পদ্ম আলপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1003',
        name: 'বীরগঞ্জ আলপনা নিকেতন & আর্ট একাডেমী',
        phone: '01830-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মঞ্চ & ফ্লোর ট্র্যাডিশনাল আলপনা',
        experienceYears: 6,
        specialties: [
            'হলুদ মঞ্চের ট্র্যাডিশনাল চালের গুঁড়োর আলপনা',
            'ডিজিটাল ব্রাশ ও ৩ডি প্যাটার্ন ডিজাইন',
            'অনুষ্ঠান প্রাঙ্গনের ওয়েলকাম আলপনা'
        ],
        dailyWage: 3000,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পালপাড়া, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে ঘরোয়া অনুষ্ঠান থেকে শুরু করে বরকনে মঞ্চের নিখুঁত ফিনিশিং আলপনা প্রস্তুতকারক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1004',
        name: 'পার্বতীপুর ঐতিহ্য আলপনা কারিগর',
        phone: '01741-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
        serviceType: 'দেয়াল চিত্র & অ্যাক্রিলিক মোটিফ',
        experienceYears: 7,
        specialties: [
            'রেস্টুরেন্ট ও কফি শপ মোটিফ আর্ট',
            'বিয়ের গেট ও মেঝের লাল-সাদা আলপনা',
            'প্রকৃতি ও পৌরাণিক লোকশিল্প ডেকোর'
        ],
        dailyWage: 3500,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর পুরাতন বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে বিয়ের পিঁড়ি, ডাব এবং ফ্লোরে দীর্ঘস্থায়ী অ্যাক্রিলিক মেহেরাপ আর্টের বিশ্বস্ত চারুশিল্পী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1005',
        name: 'ফুলবাড়ী শিল্পকলা আলপনা সোসাইটি',
        phone: '01931-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিয়ের তোরণ & পিঁড়ি আলপনা',
        experienceYears: 5,
        specialties: [
            'গায়ে হলুদের মেঝের ব্রাইডাল আলপনা',
            'কুলা, পিঁড়ি ও ডালা হাতের রঙে সাজানো',
            'অর্গানিক ইকো-ফ্রেন্ডলি কালার ব্যবহার'
        ],
        dailyWage: 2800,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী ঢাকা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে কম খরচে বর-কনের গায়ে হলুদের ঘরোয়া ও বাণিজ্যিক মেঝের আকর্ষণীয় আলপনা সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1006',
        name: 'নবাবগঞ্জ রূপকথা আলপনা & আর্ট হাউজ',
        phone: '01732-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মঞ্চ & ফ্লোর ট্র্যাডিশনাল আলপনা',
        experienceYears: 6,
        specialties: [
            'পুকুর ঘাট ও অনুষ্ঠান গেট আলপনা',
            'কলকা ও কলসি মোটিফ কারুশিল্প',
            'পূজা ও সাংস্কৃতিক অনুষ্ঠানের বর্ডার সাজানো'
        ],
        dailyWage: 3200,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ ডিগ্রি কলেজ মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে বিয়ের আসর ও সামাজিক উৎসবের মেঝের সুদৃশ্য আলপনা অংকন শিল্পী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1007',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ আলপনা স্টুডিও',
        phone: '01842-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
        serviceType: 'পহেলা বৈশাখ & শুভ নববর্ষ আলপনা',
        experienceYears: 9,
        specialties: [
            'বার্ষিক উৎসবের রাজকীয় আলপনা ডেকোরেশন',
            'স্কুল-কলেজ প্রাঙ্গনের ক্যানভাস ওয়াল আর্ট',
            'জলরং ও অ্যাক্রিলিক বর্ডার ডিজাইন'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বড় মাঠ রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে বড় আয়োজন ও সরকারি-বেসরকারি প্রতিষ্ঠানের নববর্ষ ও বসন্ত উৎসবের গ্র্যান্ড আলপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1008',
        name: 'চিরিরবন্দর কারুকাজ আলপনা শিল্প গোষ্ঠী',
        phone: '01933-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিয়ের তোরণ & পিঁড়ি আলপনা',
        experienceYears: 4,
        specialties: [
            'বরের পিঁড়ি ও কনের পিঁড়ি আর্ট',
            'মেহেদী সন্ধ্যার ওয়েলকাম ম্যাট আলপনা',
            'রঙিন মেঝের সুনির্দিষ্ট প্যাটার্ন'
        ],
        dailyWage: 2500,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর আটিয়া গ্রাম, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে ঘরোয়া গায়ে হলুদ ও আকিকার মিষ্টি কারুকাজময় লাল-সাদা-হলুদ আলপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1009',
        name: 'ঘোড়াঘাট তুলির ছোঁয়া আলপনা গ্যালাক্সি',
        phone: '01743-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80',
        serviceType: 'দেয়াল চিত্র & অ্যাক্রিলিক মোটিফ',
        experienceYears: 7,
        specialties: [
            'বাটারফ্লাই ও ফ্লোরাল দেয়াল চিত্র',
            'বিয়ের স্টেজের বিশেষ ব্যাকড্রপ মোটিফ',
            'প্লাস্টিক পেইন্ট লং লাস্টিং আলপনা'
        ],
        dailyWage: 3800,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট থানা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে দেয়ালচিত্র, বাণিজ্যিক শোরুমের নকশা এবং শুভ বিবাহের মেঝের নিখুঁত আলপনা শিল্পী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1010',
        name: 'কাহারোল মাটি ও রং আলপনা টিম',
        phone: '01853-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মঞ্চ & ফ্লোর ট্র্যাডিশনাল আলপনা',
        experienceYears: 5,
        specialties: [
            'মন্দির ও পূজা মণ্ডপ আলপনা',
            'ঐতিহ্যবাহী লোকজ পাখি ও লতা পাতা মোটিফ',
            'সহজে ধোয়া যায় এমন ভেষজ রঙে আলপনা'
        ],
        dailyWage: 2700,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল কান্তনগর রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কান্তজীর মন্দির এলাকা ও কাহারোলে পূজা, মেলা ও শুভ উৎসবের ঐতিহ্যবাহী মাটি ও ভেষজ রঙের আলপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'alp_1011',
        name: 'খানসামা বর্ণালী চারু আলপনা কেন্দ্র',
        phone: '01943-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিয়ের তোরণ & পিঁড়ি আলপনা',
        experienceYears: 6,
        specialties: [
            'গায়ে হলুদের স্টেজ ও হাঁড়ি-কুলা আলপনা',
            'অ্যাক্রিলিক চকচকে শাইন আলপনা',
            'দ্রুত সময়ের মধ্যে বড় এলাকা কাভার'
        ],
        dailyWage: 3000,
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা পাক এর হাটের কাছে, দিনাজপুর',
        isAvailable: true,
        description: 'খানসামায় বিয়ের সব ধরনের অনুষঙ্গে রঙতুলির স্পর্শে নান্দনিক আলপনা সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function AlponaArtistPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_ALPONA_ARTISTS);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল আলপনা সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchAlponaArtists = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/alpona-artist?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_ALPONA_ARTISTS);
        } catch (err) {
            setMistriList(FALLBACK_ALPONA_ARTISTS);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAlponaArtists();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/alpona-artist`, {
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
        const matchesCategory = selectedCategory === 'সকল আলপনা সেবা' || mistri.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-rose-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-rose-700">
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
                        <span>আলপনা শিল্পী হিসেবে যুক্ত হন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-rose-950 via-pink-950 to-pink-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiEdit3 className="w-4 h-4 text-pink-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল আলপনা & দেয়ালচিত্র শিল্পী ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        বিয়ের তোরণ, নববর্ষ & মেঝের আলপনা শিল্পী ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-pink-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, গায়ে হলুদ, পহেলা বৈশাখ, নববর্ষ, পূজা মণ্ডপ ও মেঝের ট্র্যাডিশনাল ও অ্যাক্রিলিক আলপনা এবং দেয়ালচিত্র শিল্পীদের সরাসরি কল করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="শিল্পী বা স্টুডিওর নাম, এলাকা বা আর্ট মোটিফ লিখে খুঁজুন..."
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
                        {ALPONA_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-rose-950 text-white shadow-md'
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
                        <span>উপলব্ধ আলপনা শিল্পী তালিকা</span>
                        <span className="bg-rose-100 text-rose-900 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Alpona Artists */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-rose-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">আলপনা শিল্পীদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiEdit3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো আলপনা শিল্পী পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80'} 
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
                                                {mistri.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-rose-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ কারুকাজ:</p>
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
                                            <span>সার্ভিস ফি (শুরু):</span>
                                        </span>
                                        <span className="font-extrabold text-rose-950 bg-rose-50 px-2.5 py-1 rounded-xl">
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
            <AlponaArtistFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <AlponaArtistDetailModal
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
