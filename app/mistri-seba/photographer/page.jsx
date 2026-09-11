'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiXCircle, 
    FiBriefcase, FiDollarSign, FiPlusCircle, FiArrowLeft, FiCamera, FiVideo
} from 'react-icons/fi';
import PhotographerFormModal from '../../../src/features/photographer/components/PhotographerFormModal';
import PhotographerDetailModal from '../../../src/features/photographer/components/PhotographerDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PHOTOGRAPHY_CATEGORIES = [
    'সকল ফটোগ্রাফি সেবা',
    'ওয়েডিং ও সিনেমাটিক ভিডিওগ্রাফি',
    'বার্থডে, বেবি শুট ও পোর্ট্রেট',
    'প্রোডাক্ট ও মডেল ক্যাটালগ শুট',
    'করপোরেট ইভেন্ট ও ডকুমেন্টারি',
    'প্রি-ওয়েডিং ও আউটডোর শুট',
    'ফ্যাশন পোর্ট্রেট ও ব্রাইডাল লুক',
    'সিনেমাটিক ড্রোন ও শর্ট ভিডিও'
];

const FALLBACK_PHOTOGRAPHER_LIST = [
    {
        id: 'pho_1001',
        name: 'মোঃ তানভীর হাসান (হেড ওয়েডিং ফটোগ্রাফার ও ড্রোন অপারেটর)',
        phone: '01718-334455',
        alternatePhone: '01816-778899',
        photo: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=600&q=80',
        photographyType: 'ওয়েডিং ও সিনেমাটিক ভিডিওগ্রাফি',
        experienceYears: 9,
        specialties: [
            'ওয়েডিং ক্যানডিড ফটোশুট ও গায়ে হলুদ সিনেমাটিক ভিডিও',
            '৪কে ড্রোন (4K Drone) অ্যারিয়েল কভারেজ ও হাইলাইটস ফিল্ম',
            'প্রি-ওয়েডিং ও পোস্ট-ওয়েডিং আউটডোর ফটোশুট'
        ],
        dailyWage: 5000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'চারু বাবুর মোড়, সিকিউরিটি ভিশন মার্কেট (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '৯ বছরের অভিজ্ঞ ফুল-ফ্রেম ক্যানন/সোনি আলফা ফটোগ্রাফার ও ৪কে ড্রোন পাইলট। বিয়ে, রিসেপশন ও হলুদের অ্যালবাম ও সিনেমাটিক ট্রেইলার তৈরিতে পারদর্শী।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'pho_1002',
        name: 'মোঃ রাজিবুল ইসলাম (বেবি শুট ও ফ্যামিলি পোর্ট্রেট এক্সপার্ট)',
        phone: '01730-556677',
        alternatePhone: '01921-889900',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        photographyType: 'বার্থডে, বেবি শুট ও পোর্ট্রেট',
        experienceYears: 7,
        specialties: [
            'নিউবর্ন ও কিউট বেবি পোর্ট্রেট শুট উইথ থিম সেটআপ',
            'বার্থডে পার্টি ও অ্যানিভার্সারি ইভেন্ট কভারেজ',
            'স্টুডিও লাইটিং উইথ ফ্যামিলি পোর্ট্রেট অ্যালবাম'
        ],
        dailyWage: 3500,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'স্টেশন রোড, ড্রিম ফটো স্টুডিও, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বাচ্চাদের জন্মদিনের রঙিন থিম পোর্ট্রেট ও পারিবারিক অ্যালবামের সুন্দর মেমোরি তৈরি করে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1003',
        name: 'মোঃ আজহারুল ইসলাম (প্রোডাক্ট ও ই-কমার্স ফটোগ্রাফার)',
        phone: '01834-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        photographyType: 'প্রোডাক্ট ও মডেল ক্যাটালগ শুট',
        experienceYears: 6,
        specialties: [
            'অনলাইন ই-কমার্স ও ফেসবুক পেজ প্রোডাক্ট ফটোশুট',
            'মডেল পোশাক ও ক্যাটালগ লাইটিং শুট',
            'ফটোপয়েন্ট ব্যাকগ্রাউন্ড রিমুভাল ও প্রফেশনাল রিটার্চিং'
        ],
        dailyWage: 4000,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পুরানো বাসস্ট্যান্ড সংলগ্ন স্টুডিও, দিনাজপুর',
        isAvailable: true,
        description: 'অনলাইন শপ ও ব্র্যান্ডিংয়ের জন্য প্রোডাক্ট ও মডেলের হাই-রেজুলেশন ক্যাটালগ ছবি তোলে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1004',
        name: 'মোঃ শফিকুল ইসলাম (করপোরেট ও সেমিনার ভিডিওগ্রাফার)',
        phone: '01745-112233',
        alternatePhone: '01614-667788',
        photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        photographyType: 'করপোরেট ইভেন্ট ও ডকুমেন্টারি',
        experienceYears: 10,
        specialties: [
            'অফিসিয়াল সেমিনার, এজিএম ও ওয়ার্কশপ কভারেজ',
            'ডকুমেন্টারি ও শর্ট ফিল্ম সীন ভিডিওগ্রাফি',
            'মাল্টি-ক্যামেরা লাইভ স্ট্রিমিং ও প্রজেক্টর সেটআপ'
        ],
        dailyWage: 6000,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর নতুন বাজার, ফোকাস মিডিয়া লিমিটেড, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুর ও দিনাজপুরে সরকারি ও বেসরকারি সংস্থার সেমিনার, সভা ও ইভেন্টের মাল্টি-ক্যামেরা ভিডিও রেকর্ড ও ইউটিউব লাইভ স্ট্রিমিং সম্পন্ন করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1005',
        name: 'মোঃ জাহিদ হাসান (আউটডোর ও কাপল পোর্ট্রেট স্পেশালিস্ট)',
        phone: '01929-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        photographyType: 'প্রি-ওয়েডিং ও আউটডোর শুট',
        experienceYears: 5,
        specialties: [
            'প্রাকৃতিক লোকেশনে প্রি-ওয়েডিং ও পোস্ট-ওয়েডিং কাপল শুট',
            'ন্যাচারাল সানলাইট পোর্ট্রেট ওBokeh লাইটিং',
            'ইনস্টাগ্রাম রিলস (Reels) ও শর্টস সিনেমাটিক এডিটিং'
        ],
        dailyWage: 3000,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'রামসাগর মোড়, রামসাগর পার্ক সংলগ্ন ফটো ক্লাব, দিনাজপুর সদর',
        isAvailable: true,
        description: 'রামসাগর, কান্তজী জিউ মন্দির ও সুফিয়া পার্কে কাপলদের সিনেমাটিক রিলস ও প্রাকৃতিক পোর্ট্রেট ফটোশুট করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1006',
        name: 'মেসার্স ক্লিক মিডিয়া ও ডিজিটাল স্টুডিও',
        phone: '01721-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80',
        photographyType: 'ওয়েডিং ও সামাজিক উৎসব',
        experienceYears: 12,
        specialties: [
            'বিবাহ ও আকিকার ঐতিহ্যবাহী ও আধুনিক ডিজিটাল অ্যালবাম',
            'ফটোগ্লাস মগ, ফটোফ্রেম ও ডিজিটাল ল্যামিনেশন',
            'মেহেরাফুল ও ক্যানডিড ওয়েডিং ভিডিও'
        ],
        dailyWage: 4500,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ক্লিক মিডিয়া, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে ১২ বছর ধরে বিশ্বস্ততার সাথে বিয়ের ক্যামেরা টিম সার্ভিস ও কালার প্রিন্টিং সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1007',
        name: 'মোঃ সাদ্দাম হোসেন (ফ্যাশন পোর্ট্রেট ও মেকআপ ফটোশুট)',
        phone: '01819-887766',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        photographyType: 'ফ্যাশন পোর্ট্রেট ও ব্রাইডাল লুক',
        experienceYears: 8,
        specialties: [
            'পার্লার ব্রাইডাল মেকআপ ও কনে ফটোশুট',
            'ফ্যাশন মডেল পোর্টফোলিও ও গ্ল্যামারাস লাইটিং',
            'স্কিন মেকআপ মেটিন ও হাই-এন্ড ফটো এডিটিং'
        ],
        dailyWage: 4000,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার, ফ্যাশন ফটো কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'বিউটি পার্লারের কনে মেকআপ পোর্টফোলিও এবং মডেলদের হাই-কোয়ালিটি গ্ল্যামার শুট সার্ভিস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1008',
        name: 'মোঃ তানজিম আহমেদ (ড্রোন ও রিলস মেকার)',
        phone: '01917-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        photographyType: 'সিনেমাটিক ড্রোন ও শর্ট ভিডিও',
        experienceYears: 6,
        specialties: [
            'ডিজেআই (DJI) ৪কে ড্রোন দিয়ে আকাশপথের ভিডিওগ্রাফি',
            'ইনস্টাগ্রাম ও ফেসবুকের ভাইরাল রিলস শুটিং',
            'লাইটিং সোর্সিং ও ফাস্ট এডিটিং ডেলিভারি'
        ],
        dailyWage: 3500,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর লিঙ্ক রোড, সিনেমাটিক ফটো স্টুডিও, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দর এলাকায় ড্রোন দিয়ে ইভেন্ট কভারেজ এবং ট্রাভেল/ওয়েডিং সিনেমাটিক ভিডিও তৈরি করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1009',
        name: 'মোঃ খোরশেদ আলম (স্পোর্টস ও রিয়েল এস্টেট ফটোগ্রাফার)',
        phone: '01738-776655',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        photographyType: 'স্পোর্টস, আর্কিটেকচার ও প্রপার্টি',
        experienceYears: 9,
        specialties: [
            'স্পোর্টস টুর্নামেন্ট ও কালচারাল প্রোগ্রাম শুটিং',
            'রিয়েল এস্টেট ও বাসা বাড়ীর ভেতরের ওয়াইড-অ্যাঙ্গেল ছবি',
            'এইচডিআর আর্কিটেকচারাল ফটোগ্রাফি'
        ],
        dailyWage: 3500,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'খেলার মাঠের অ্যাকশন স্পোর্টস ফটোগ্রাফি এবং প্রপার্টি/বাসা বিক্রির রিয়েল এস্টেট ছবি তুলে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1010',
        name: 'মেসার্স লেন্স পয়েন্ট মিডিয়া ল্যাব',
        phone: '01847-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
        photographyType: 'সম্পূর্ণ ইভেন্ট ফটো ও ভিডিও প্যাকেজ',
        experienceYears: 11,
        specialties: [
            '২ দিনব্যাপী হলুদ ও বিয়ের অল-ইন-ওয়ান মেমোরি প্যাকেজ',
            'প্রিমিয়াম লেদার বাউন্ডেড ৩ডি এলবাম',
            'লাইভ এলইডি স্ক্রিন ও প্রজেক্টর প্রজেকশন'
        ],
        dailyWage: 7000,
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট বাসস্ট্যান্ড, লেন্স পয়েন্ট মিডিয়া, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে সম্পূর্ণ প্রফেশনাল সনি ও ক্যানন ডিএসএলআর/মিররলেস ক্যামেরা ক্রু টিম।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'pho_1011',
        name: 'মোঃ আশরাফুল ইসলাম (পাসপোর্ট ফটো ও সাধারণ ইভেন্ট মেকার)',
        phone: '01758-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
        photographyType: 'লোকাল ইভেন্ট ও ফটো প্রিন্ট',
        experienceYears: 8,
        specialties: [
            'পাসপোর্ট, স্ট্যাম্প ও ইনস্ট্যান্ট ফটো এডিটিং',
            'পারিবারিক খাৎনা, আকিকা ও ছোটখাটো ঘরোয়া শুট',
            'ডিজিটাল ফটোল্যাব ফোটো ফ্রেমিং'
        ],
        dailyWage: 2500,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার, ডিজিটাল ল্যাব, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে বিশ্বস্ততার সাথে ইনস্ট্যান্ট ফটো এডিটিং, ফ্রেম এবং ঘরোয়া অনুষ্ঠানের ক্যাজুয়াল ছবি তোলা হয়।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function PhotographerPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_PHOTOGRAPHER_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ফটোগ্রাফি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchPhotographers = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/photographer?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_PHOTOGRAPHER_LIST);
        } catch (err) {
            setMistriList(FALLBACK_PHOTOGRAPHER_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPhotographers();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/photographer`, {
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
            (mistri.photographyType && mistri.photographyType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            mistri.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (mistri.specialties && mistri.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || mistri.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ফটোগ্রাফি সেবা' || mistri.photographyType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-purple-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-purple-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-purple-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>মিস্ত্রি সেবায় ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-purple-800 hover:bg-purple-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>ফটোগ্রাফার হিসেবে যুক্ত হন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-purple-950 via-pink-950 to-purple-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiCamera className="w-4 h-4 text-pink-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল ফটোগ্রাফার ও ভিডিওগ্রাফার ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ওয়েডিং, বেবি শুট ও ড্রোন ফটোগ্রাফার ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-purple-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        বিয়ে, আকিকা, জন্মদিন, ই-কমার্স প্রোডাক্ট ও সিনেমাটিক ৪কে ড্রোন ভিডিওগ্রাফির অভিজ্ঞ ক্যামেরা ক্রুদের সাথে সরাসরি কথা বলুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা ক্যানডিড/ড্রোন ইত্যাদি লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-md cursor-pointer"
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
                        {PHOTOGRAPHY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-purple-900 text-white shadow-md'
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
                        <span>উপলব্ধ ফটোগ্রাফার তালিকা</span>
                        <span className="bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Mistris */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-purple-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ফটোগ্রাফার তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiCamera className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ফটোগ্রাফার পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 text-[10px] font-black border border-purple-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-purple-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-purple-700 truncate">
                                                {mistri.photographyType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-purple-600 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-purple-50 text-purple-800 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-purple-600 w-3.5 h-3.5" />
                                            <span>প্যাকেজ চার্জ:</span>
                                        </span>
                                        <span className="font-extrabold text-purple-900 bg-purple-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-purple-800 hover:bg-purple-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <PhotographerFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <PhotographerDetailModal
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
