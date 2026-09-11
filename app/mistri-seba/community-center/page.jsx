'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiHome, FiDollarSign, FiUsers
} from 'react-icons/fi';
import CommunityCenterFormModal from '../../../src/features/communityCenter/components/CommunityCenterFormModal';
import CommunityCenterDetailModal from '../../../src/features/communityCenter/components/CommunityCenterDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CENTER_CATEGORIES = [
    'সকল কমিউনিটি সেন্টার',
    'লক্সারি কনভেনশন হল',
    'কমিউনিটি সেন্টার ও পার্কিং',
    'এসি ব্যাংকুয়েট হল',
    'সাশ্রয়ী সামাজিক হল',
    'গার্ডেন ভিউ ও ব্যাংকুয়েট'
];

const FALLBACK_COMMUNITY_CENTER_LIST = [
    {
        id: 'cc_1001',
        name: 'রয়েল রাজপ্রাসাদ কনভেনশন সেন্টার & ব্যাকুয়েট',
        phone: '01711-223344',
        alternatePhone: '01819-556677',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
        centerType: 'লক্সারি কনভেনশন হল',
        capacity: 2000,
        rentPerDay: 45000,
        amenities: [
            'সম্পূর্ণ সেন্ট্রাল এসি হল রুম',
            '১০০+ গাড়ি পার্কিং সুবিধা',
            'ডিজিটাল এলইডি স্ক্রিন ও রয়্যাল স্টেজ',
            '২৪ ঘণ্টা হেভি জেনারেটর পাওয়ার ব্যাকআপ',
            'পৃথক আধুনিক ডাইনিং ও এসি ব্রাইডাল রুম'
        ],
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, রাজবাড়ী রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুর শহরের সর্বাধুনিক ও দৃষ্টিনন্দন লক্সারি কনভেনশন হল। বিবাহ, রিসেপশন, কর্পোরেট কনফারেন্স ও ভিআইপি প্রোগ্রামের সেরা ভেন্যু।',
        galleryImages: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'cc_1002',
        name: 'দিনাজপুর গ্র্যান্ড কমিউনিটি সেন্টার',
        phone: '01722-334455',
        alternatePhone: '01912-889900',
        photo: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80',
        centerType: 'কমিউনিটি সেন্টার ও পার্কিং',
        capacity: 1500,
        rentPerDay: 35000,
        amenities: [
            'বিশাল এয়ারকন্ডিশনড ব্যাংকুয়েট হল',
            'নিরাপদ সিসিটিভি ও সিকিউরিটি গার্ড',
            'বিশাল পরিচ্ছন্ন ডাইনিং এলাকা',
            'আধুনিক রন্ধনশালা ও আলাদা ওয়াশ জোন'
        ],
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'বালুবাড়ী প্রধান সড়ক, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৫০০+ অতিথি ধারণক্ষমতা সম্পন্ন শীতাতপ নিয়ন্ত্রিত কমিউনিটি সেন্টার। মনোরম পরিবেশ ও সুপরিসর পার্কিং।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1003',
        name: 'বীরগঞ্জ উৎসব প্যালেস & কমিউনিটি হল',
        phone: '01833-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
        centerType: 'এসি ব্যাংকুয়েট হল',
        capacity: 1200,
        rentPerDay: 28000,
        amenities: [
            'এসি হল রুম ও সাউন্ড সিস্টেম',
            'বাইক ও কার বিস্তৃত পার্কিং এলাকা',
            'ভিআইপি ড্রেসিং ও মেকআপ রুম',
            'অটোমেটিক জেনারেটর ব্যাকআপ'
        ],
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বিজয় চত্বর সংলগ্ন, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলার কেন্দ্রস্থলে মনোরম আলো ও পরিবেশের এসি ব্যাংকুয়েট উৎসব হল।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1004',
        name: 'পার্বতীপুর সেন্ট্রাল কনভেনশন হল',
        phone: '01744-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
        centerType: 'লক্সারি কনভেনশন হল',
        capacity: 1800,
        rentPerDay: 38000,
        amenities: [
            'সেন্ট্রাল এসি হল ও সাউন্ডপ্রুফ ডিজাইন',
            'হেভি ডিউটি কিচেন এলাকা',
            'গাড়ি ও বাস পার্কিং সুবিধা',
            'ব্যান্ড ও লাইটিং সেটআপ পয়েন্ট'
        ],
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর নতুন বাজার প্রধান সড়ক, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর রেলওয়ে জংশন ও শহরবাসীর জন্য সুপ্রশস্ত ভিআইপি বিয়ের অনুষ্ঠান হল।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1005',
        name: 'ফুলবাড়ী সানরাইজ পার্টি সেন্টার',
        phone: '01955-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
        centerType: 'এসি ব্যাংকুয়েট হল',
        capacity: 1000,
        rentPerDay: 22000,
        amenities: [
            'এসি হল রুম ও আধুনিক স্টেজ',
            'ডাইনিং টেবিল-চেয়ার ও ওয়েটার সাপোর্ট',
            'সাউন্ড বক্স ও স্টেজ স্পটলাইট',
            'জেনারেটর সুবিধা'
        ],
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে আকিকা, গায়ে হলুদ ও বিয়ের সেরা বাজেটের আধুনিক পার্টি হল।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1006',
        name: 'নবাবগঞ্জ ড্রিম ক্যাসেল কমিউনিটি সেন্টার',
        phone: '01766-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
        centerType: 'কমিউনিটি সেন্টার ও পার্কিং',
        capacity: 1000,
        rentPerDay: 20000,
        amenities: [
            'সুপরিসর ডাইনিং ও এন্ট্রি গেট',
            'কার ও বাইক পার্কিং স্পেস',
            'আইসোলেটেড রান্নার ঘর',
            'জেনারেটর পরিষেবা'
        ],
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাসস্ট্যান্ড রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ এলাকায় বড় সামাজিক অনুষ্ঠান, বিয়ে ও বার্ষিক আয়োজনের নির্ভরযোগ্য কেন্দ্র।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1007',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ মেগাসিটি কনভেনশন হল',
        phone: '01877-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
        centerType: 'লক্সারি কনভেনশন হল',
        capacity: 1500,
        rentPerDay: 30000,
        amenities: [
            'সম্পূর্ণ এসি হল ও ব্যাকড্রপ লাইটিং',
            'বিশাল ওপেন ডাইনিং প্লাজা',
            'ভিআইপি গেস্ট লবি ও গ্রুম রুম',
            '২৪ ঘন্টা জেনারেটর সার্ভিস'
        ],
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে সুপ্রশস্ত ডাইনিং ও কনভেনশন হলের দৃষ্টিনন্দন আন্তর্জাতিক মানের অভিজ্ঞতা।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1008',
        name: 'চিরিরবন্দর গ্রীন ভ্যালি গার্ডেন & ব্যাংকুয়েট হল',
        phone: '01988-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
        centerType: 'এসি ব্যাংকুয়েট হল',
        capacity: 800,
        rentPerDay: 18000,
        amenities: [
            'গার্ডেন ভিউ এসি ব্যাংকুয়েট হল',
            'আউটডোর ও ইনডোর বসার সুবিধা',
            'পার্কিং ও সিসিটিভি ক্যামেরা',
            'জেনারেটর সাপোর্ট'
        ],
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর লিঙ্ক রোড, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে প্রাকৃতিক সবুজ পরিবেশ ও আধুনিক ব্যাংকুয়েট হল।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1009',
        name: 'ঘোড়াঘাট রয়্যাল প্যালেস কমিউনিটি কেন্দ্র',
        phone: '01799-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80',
        centerType: 'সাশ্রয়ী সামাজিক হল',
        capacity: 900,
        rentPerDay: 16000,
        amenities: [
            'বিশাল সামাজিক হল ও স্টেজ',
            'সুপরিসর ডাইনিং টেবিল সুবিধা',
            'জেনারেটর পাওয়ার ব্যাকআপ',
            'কুকিং জেনারেটর স্পেস'
        ],
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে সাশ্রয়ী ভাড়ায় বিয়ে, আকিকা ও সভা আয়োজনের আধুনিক হল।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1010',
        name: 'কাহারোল উৎসব মোহনা কমিউনিটি সেন্টার',
        phone: '01811-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
        centerType: 'সাশ্রয়ী সামাজিক হল',
        capacity: 800,
        rentPerDay: 15000,
        amenities: [
            'এসি হল রুম ও আধুনিক ডাইনিং',
            'বাইক ও কার পার্কিং এরিয়া',
            'জেনারেটর পরিষেবা'
        ],
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোল উপজেলা সদরে পারিবারিক উৎসব ও বিয়ের নির্ভরযোগ্য পার্টি সেন্টার।',
        galleryImages: [],
        status: 'approved'
    },
    {
        id: 'cc_1011',
        name: 'খানসামা ড্রিমল্যান্ড পার্টি হাউজ',
        phone: '01922-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
        centerType: 'এসি ব্যাংকুয়েট হল',
        capacity: 700,
        rentPerDay: 14000,
        amenities: [
            'এসি ব্যাংকুয়েট ও বর-কনে ড্রেসিং রুম',
            'পরিচ্ছন্ন ওয়াশ জোন ও ডাইনিং',
            'জেনারেটর সাপোর্ট'
        ],
        district: 'দিনাজপুর',
        upazila: 'খানসামা',
        address: 'খানসামা নতুন বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'খানসামায় জন্মদিন, গায়ে হলুদ ও ছোট বড় অনুষ্ঠানের পার্টি হল।',
        galleryImages: [],
        status: 'approved'
    }
];

export default function CommunityCenterPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_COMMUNITY_CENTER_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল কমিউনিটি সেন্টার');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchCommunityCenters = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/community-center?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_COMMUNITY_CENTER_LIST);
        } catch (err) {
            setMistriList(FALLBACK_COMMUNITY_CENTER_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCommunityCenters();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/community-center`, {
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
            (mistri.centerType && mistri.centerType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.amenities && mistri.amenities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল কমিউনিটি সেন্টার' || mistri.centerType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-emerald-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>কমিউনিটি সেন্টার যোগ করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-emerald-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiHome className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা কমিউনিটি সেন্টার & কনভেনশন হল ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        বিবাহ, রিসেপশন & ব্যাংকুয়েট হল ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ের অনুষ্ঠান, আকিকা, জন্মদিন, কর্পোরেট কনফারেন্স ও সামাজিক আয়োজনের সেন্ট্রাল এসি কনভেনশন হল ও পার্কিং সম্বলিত সেন্টারের সাথে সরাসরি যোগাযোগ করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="সেন্টারের নাম, এলাকা বা এসি/পার্কিং ইত্যাদি লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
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
                        {CENTER_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-emerald-900 text-white shadow-md'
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
                        <span>উপলব্ধ কমিউনিটি সেন্টার তালিকা</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Community Centers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">কমিউনিটি সেন্টার তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiHome className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো কমিউনিটি সেন্টার পাওয়া যায়নি</h3>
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
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-100 flex items-center space-x-1">
                                                    <FiUsers className="w-3 h-3 text-emerald-600 inline" />
                                                    <span>{mistri.capacity ? `${mistri.capacity}+ জন` : 'N/A'}</span>
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-emerald-700 truncate">
                                                {mistri.centerType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Amenities */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">সুবিধাসমূহ:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {mistri.amenities && mistri.amenities.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {mistri.amenities && mistri.amenities.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-[10px] font-black">
                                                    +{mistri.amenities.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rent */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-emerald-600 w-3.5 h-3.5" />
                                            <span>দৈনিক ভাড়া (শিফট):</span>
                                        </span>
                                        <span className="font-extrabold text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-xl">
                                            {mistri.rentPerDay ? `৳${mistri.rentPerDay}` : 'আলোচনা সাপেক্ষে'}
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <CommunityCenterFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <CommunityCenterDetailModal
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
