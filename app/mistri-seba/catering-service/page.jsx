'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiXCircle, 
    FiBriefcase, FiDollarSign, FiPlusCircle, FiArrowLeft, FiCoffee, FiUsers
} from 'react-icons/fi';
import CateringServiceFormModal from '../../../src/features/cateringService/components/CateringServiceFormModal';
import CateringServiceDetailModal from '../../../src/features/cateringService/components/CateringServiceDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CATERING_CATEGORIES = [
    'সকল ক্যাটারিং সেবা',
    'বিয়ে, গায়ে হলুদ ও করপোরেট বুফে',
    'ঐতিহ্যবাহী মেজবান ও সামাজিক অনুষ্ঠান',
    'বিয়ে, জন্মদিন ও পারিবারিক আপ্যায়ন',
    'করপোরেট লাঞ্চ, সেমিনার ও অফিসিয়াল ইভেন্ট',
    'ডেজার্ট, মিষ্টি ও স্পেশাল বোরহানি স্টল',
    'শাহী বিরিয়ানি ও কাচ্চি স্পেশাল',
    'পারিবারিক ও পিকনিক ক্যাটারিং'
];

const FALLBACK_CATERING_LIST = [
    {
        id: 'cat_1001',
        name: 'শাহজাহান বাবুর্চি ও রয়্যাল ক্যাটারিং সার্ভিস',
        phone: '01717-223344',
        alternatePhone: '01815-667788',
        photo: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
        cateringType: 'বিয়ে, গায়ে হলুদ ও করপোরেট বুফে',
        experienceYears: 18,
        specialties: [
            'দম কাচ্চি বিরিয়ানি, খাসির রেজালা ও শাহী বোরহানি এক্সপার্ট',
            'বিয়ে, আকিকা, খাৎনা ও করপোরেট মিটিংয়ে সর্বাধুনিক বুফে সেটআপ',
            '১০০০ থেকে ৫০০০ মানুষের নিখুঁত রান্না ও ওয়েটার ম্যানেজমেন্ট'
        ],
        dailyWage: 350,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'সুইহারী, কিচেন এন্ড ক্যাটারিং হাউস, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৮ বছরের অভিজ্ঞ দিনাজপুরের রয়্যাল বাবুর্চি দল। বিয়ে, গায়ে হলুদ, বার্ষিকী ও করপোরেট অনুষ্ঠানে শাহী কাচ্চি, রোস্ট, রেজালা ও বোরহানি নিখুঁত স্বাদে পরিবেশন করি।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'cat_1002',
        name: 'উত্তরবঙ্গ মেজবানি ও ঐতিহ্যবাহী ক্যাটারার্স',
        phone: '01729-445566',
        alternatePhone: '01920-778899',
        photo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
        cateringType: 'ঐতিহ্যবাহী মেজবান ও সামাজিক অনুষ্ঠান',
        experienceYears: 14,
        specialties: [
            'চাটগাঁই মেজবানি গরুর মাংস, নলার ঝোল ও চনার ডাল',
            'বিয়ে ও বড় ধরনের গণভোজের ঐতিহ্যবাহী রান্না',
            'লাইভ জিলাপি ও শাহী ফিরনি ডেজার্ট কাউন্টার'
        ],
        dailyWage: 300,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'বালুয়াডাঙ্গা, মেজবান হাউস, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বিশেষ স্বাদের মেজবানি মাংস ও ডাল চচ্চড়ির নির্ভরযোগ্য ক্যাটারিং সার্ভিস। সম্পূর্ণ নিজস্ব তৈজসপত্র ও ওয়েটারসহ সার্ভিস দেওয়া হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1003',
        name: 'আরিফ বাবুর্চি ও ইভেন্ট ক্যাটারিং',
        phone: '01833-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
        cateringType: 'বিয়ে, জন্মদিন ও পারিবারিক আপ্যায়ন',
        experienceYears: 10,
        specialties: [
            'মোরগ পোলাও, বিফ ভুনা ও স্পেশাল চিকেন রোস্ট',
            'বার্থডে পার্টি ও হোম গেট-টুগেদার স্মল প্যাক ক্যাটারিং',
            'সালাদ আর্ট ও ফুড ডেকোরেশন'
        ],
        dailyWage: 280,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড সংলগ্ন ফুড কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ এলাকার জনপ্রিয় বাবুর্চি দল। বিয়ে, আকিকা ও জন্মদিনের ঘরোয়া ও বড় প্রোগ্রামে সুস্বাদু পোলাও ও রোস্টের রান্না করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1004',
        name: 'স্মার্ট ফুডস বিআইপি ক্যাটারিং সার্ভিস',
        phone: '01744-001122',
        alternatePhone: '01613-556677',
        photo: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
        cateringType: 'করপোরেট লাঞ্চ, সেমিনার ও অফিসিয়াল ইভেন্ট',
        experienceYears: 12,
        specialties: [
            'অফিসিয়াল সেমিনার, ওয়ার্কশপ ও বার্ষিক সাধারণ সভা (AGM) লাঞ্চ বক্স',
            'চায়নিজ ফ্রাইড রাইস, চিলি চিকেন ও থাই স্যুপ সার্ভিস',
            'প্রিমিয়াম টি-ব্রেক, কফি ও স্ন্যাকস স্টল'
        ],
        dailyWage: 400,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর সেন্ট্রাল প্লাজা, স্মার্ট ক্যাটারার্স, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর ও দিনাজপুরে ব্যাংক, এনজিও ও কর্পোরেট অফিসের মিটিং ও সেমিনারে হাইজিনিক লাঞ্চ বক্স ও কফি প্যাক ক্যাটারিং সরবরাহ করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1005',
        name: 'মোঃ দুলাল হোসেন (মিষ্টি, দধি ও শাহী ডেজার্ট এক্সপার্ট)',
        phone: '01928-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
        cateringType: 'ডেজার্ট, মিষ্টি ও স্পেশাল বোরহানি স্টল',
        experienceYears: 15,
        specialties: [
            'দিনাজপুরের ঐতিহ্যবাহী পাপড় মিষ্টি, কাঁচাগোল্লা ও মিষ্টি দই',
            'শাহী ফিরনি, জর্দা, গোলাপ জামুন ও ক্ষীরসা ডেজার্ট',
            'বিবাহের গেটে ঠান্ডা বোরহানি ও ম্যাঙ্গো জুস কর্নার'
        ],
        dailyWage: 320,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'গনেশতলা সুইট মার্কেট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বিবাহ ও যেকোনো শুভ সামাজিক অনুষ্ঠানে সরাসরি ভেন্যুতে তৈরি তাজা জিলাপি, জর্দা ও বোরহানি কাউন্টার পরিচালনা করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1006',
        name: 'মেসার্স মা মণি ক্যাটারিং এন্ড বাবুর্চি ঘর',
        phone: '01720-998877',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&w=600&q=80',
        cateringType: 'বিয়ে ও সামাজিক ভোজ',
        experienceYears: 16,
        specialties: [
            'বিফ খাসি বিরিয়ানি ও টিক্কা কাবাব',
            'সকল ধরনের ফ্রাই, গ্রিল ও তন্দুরি কিচেন সাপোর্ট',
            'অনুষ্ঠানের ডাইনিং টিবিল ওয়েটার ও বয় ম্যানেজমেন্ট'
        ],
        dailyWage: 300,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ক্যাটারার্স প্লাজা, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ী এলাকার সেরা ওয়েটার ও বাবুর্চি দল। বিয়ে ও পারিবারিক আপ্যায়নে সম্পূর্ণ ঝামেলামুক্ত ক্যাটারিং সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1007',
        name: 'বরেন্দ্র চাটগাঁইয়া ও শাহী পাকঘর',
        phone: '01818-776655',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
        cateringType: 'শাহী বিরিয়ানি ও কাচ্চি স্পেশাল',
        experienceYears: 11,
        specialties: [
            'পুরান ঢাকার স্টাইলে খাসির কাচ্চি ও আলু বোখারা চাটনি',
            'গ্রিল চিকেন ও বাটার নান রুটি লাইভ স্টল',
            'ভিআইপি টেবিল সার্ভিস ও প্রিমিয়াম ক্রকেরিজ সার্ভিস'
        ],
        dailyWage: 350,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাসস্ট্যান্ড, শাহী পাকঘর, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে রয়্যাল স্বাদের খাঁটি খাসির কাচ্চি ও বোরহানি রান্নার বিশ্বস্ত ব্র্যান্ড।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1008',
        name: 'মেসার্স গোল্ডেন চামচ ক্যাটারিং এন্ড ডেকোরেশন',
        phone: '01916-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80',
        cateringType: 'সম্পূর্ণ ইভেন্ট ও ক্যাটারিং প্যাকেজ',
        experienceYears: 9,
        specialties: [
            'প্যান্ডেল ডেকোরেশন, চেয়ার-টেবিল ও ক্যাটারিং লাইটিং',
            'ফ্রাইড রাইস, কিসমিস পোলাও ও চিকেন ফ্রাই',
            'ফাস্টফুড ও স্নেকস কাউন্টার ইভেন্ট'
        ],
        dailyWage: 320,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট সংলগ্ন, গোল্ডেন ইভেন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে বিয়ে ও সামাজিক অনুষ্ঠানের সামিয়ানা ডেকোরেশন এবং খাবার পরিবেশন একসাথে কম্বো প্যাকেজে সরবরাহ করা হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1009',
        name: 'মোঃ খলিল বাবুর্চি (সুস্বাদু খিচুড়ি ও হাঁসের মাংস বিশেষজ্ঞ)',
        phone: '01737-665544',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
        cateringType: 'পারিবারিক ও পিকনিক ক্যাটারিং',
        experienceYears: 13,
        specialties: [
            'শীতকালীন হাঁসের মাংস ভুনা ও চালের আটার রুটি',
            'ভুনা খিচুড়ি, ডিম ভুনা ও রুই মাছের দোপিয়াজা',
            'শিক্ষা সফর ও পিকনিকের স্পেশাল খাবার প্যাকেজ'
        ],
        dailyWage: 280,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'বোচাগঞ্জে হাঁসের মাংস ভুনা, বুটের ডাল খিচুড়ি এবং পিকনিকের স্পেশাল মেনু তৈরিতে অভিজ্ঞ পারদর্শী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1010',
        name: 'গ্রিন ভ্যালি ব্যাংকুয়েট ও ক্যাটারিং হাউস',
        phone: '01846-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=600&q=80',
        cateringType: 'প্রিমিয়াম রিফুয়েলিং ও নাইট পার্টি বুফে',
        experienceYears: 8,
        specialties: [
            'নাইট পার্টি, রিইউনিয়ন ও এভারগ্রিন মিউজিক্যাল নাইট ফুড',
            'বিফ কাবাব, শিক কাবাব ও পরোটা জোন',
            'প্রফেশনাল লেডি এন্ড জেন্টলমেন ডাইনিং ক্রু'
        ],
        dailyWage: 380,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট বাসস্ট্যান্ড, গ্রিন ভ্যালি ক্যাটারিং, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে নাইট পার্টি ও রিইউনিয়ন ইভেন্টের জন্য বারবিকিউ ও ক্যাটারিং বুফে সার্ভিস দেওয়া হয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'cat_1011',
        name: 'মোঃ আশরাফুল আলম (হাজীর বিরিয়ানি ও লোকাল ডিশ মাস্টার)',
        phone: '01757-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80',
        cateringType: 'বিয়ে ও আকিকা রান্না',
        experienceYears: 10,
        specialties: [
            'স্পেশাল চিকেন বিরিয়ানি ও ডিম কোপ্তা',
            'গরুর হাড়ি কাচ্চি ও আলুর রোস্ট',
            'স্বল্প বাজেটে মানসম্পন্ন সুস্বাদু আপ্যায়ন'
        ],
        dailyWage: 260,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও বড় সামাজিক অনুষ্ঠানে সাশ্রয়ী খরচে সুস্বাদু বিরিয়ানি ও পোলাও রান্নার বিশ্বস্ত বাবুর্চি।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function CateringServicePage() {
    const [mistriList, setMistriList] = useState(FALLBACK_CATERING_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ক্যাটারিং সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchCateringServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/catering-service?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_CATERING_LIST);
        } catch (err) {
            setMistriList(FALLBACK_CATERING_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCateringServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/catering-service`, {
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
            (mistri.cateringType && mistri.cateringType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ক্যাটারিং সেবা' || mistri.cateringType === selectedCategory;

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
                        <span>ক্যাটারিং বা বাবুর্চি নিবন্ধন করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-amber-950 via-orange-950 to-amber-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiCoffee className="w-4 h-4 text-amber-300" />
                        <span>দিনাজপুর জেলা ক্যাটারিং ও রয়্যাল বাবুর্চি ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ক্যাটারিং সার্ভিস ও রয়্যাল ইভেন্ট বাবুর্চি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-amber-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, আকিকা, গায়ে হলুদ, মেজবান, সেমিনার ও পিকনিকের অভিজ্ঞ কাচ্চি, পোলাও ও রোস্টের বাবুর্চিদের সরাসরি ফোনে যোগাযোগ করে বুকিং দিন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা কাচ্চি/পোলাও ইত্যাদি লিখে খুঁজুন..."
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
                
                {/* Specialty Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {CATERING_CATEGORIES.map((cat) => (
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
                        <span>উপলব্ধ ক্যাটারিং ও বাবুর্চি তালিকা</span>
                        <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Mistris */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ক্যাটারিং তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiCoffee className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ক্যাটারিং সেবা পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80'} 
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
                                                {mistri.cateringType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-amber-600 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{mistri.upazila}, {mistri.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">রান্নার দক্ষতা:</p>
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
                                            <span>আনুমানিক প্লেট প্রতি:</span>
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
            <CateringServiceFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <CateringServiceDetailModal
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
