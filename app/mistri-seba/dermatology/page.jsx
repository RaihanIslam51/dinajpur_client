'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock
} from 'react-icons/fi';
import DermatologyFormModal from '../../../src/features/dermatology/components/DermatologyFormModal';
import DermatologyDetailModal from '../../../src/features/dermatology/components/DermatologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const DERMATOLOGY_CATEGORIES = [
    'সকল চর্ম ও যৌন সেবা',
    'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
    'লেজার স্কিন কেয়ার & কসমোটোলজি',
    'মহিলা ও শিশুদের স্কিন কেয়ার',
    'যৌন স্বাস্থ্য & সেক্সুয়াল মেডিসিন সেন্টার'
];

const FALLBACK_DERMATOLOGY_DATA = [
    {
        id: 'der_1001',
        name: 'ডাঃ প্রফেসর মোঃ জাহিদুল ইসলাম',
        degrees: 'MBBS, DDV (DU), FCPS (Dermatology & Venereology)',
        hospitalAffiliation: 'প্রাক্তন বিভাগীয় প্রধান (চর্ম ও যৌন রোগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01712-889900',
        alternatePhone: '01819-112233',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 18,
        specialties: [
            'একজিমা, সোরিয়াসিস & দীর্ঘমেয়াদী এলার্জি নিরাময়',
            'যৌন ব্যাধি, শুক্রাণু স্বল্পতা & পুরুষত্বহীনতা চিকিৎসা',
            'মেছতা, স্কিন ব্ল্যাক হেডস & লেজার স্পট রিমুভাল'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, স্কিন কেয়ার & লেজার স্পেশালিস্ট সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '১৮ বছরের অভিজ্ঞ চর্ম, এলার্জি, চর্ম কসমোটোলজি ও যৌন রোগ বিশেষজ্ঞ ডাক্তার।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'der_1002',
        name: 'দিনাজপুর স্কিন লেজার & এলার্জি সেন্টার',
        degrees: 'বিশেষায়িত চর্ম রোগ, কসমোটোলজি ও যৌন স্বাস্থ্য কেন্দ্র',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল স্কিন অ্যান্ড ডার্মা পয়েন্ট',
        phone: '01733-445566',
        alternatePhone: '01912-778899',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লেজার স্কিন কেয়ার & কসমোটোলজি',
        experienceYears: 14,
        specialties: [
            'ব্রণ ও ব্রণের গর্ত ভরাট কেমিক্যাল পিলিং & ট্যাটু রিমুভাল',
            'চুল পড়া (Hair Loss) ও টাক মাথার পিআরপি (PRP Therapy)',
            'যৌন ব্যাধি সংক্রামক চর্মরোগের আধুনিক কেয়ার'
        ],
        visitingFee: 700,
        chamberTime: 'সকাল ১০:০০ - দুপুর ২:০০ ও বিকাল ৪:৩০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, ডার্মা প্লাজা (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'লেজার পিআরপি, ফেসিয়াল কসমোটোলজি ও অ্যালার্জি স্কিন প্রিক টেস্টের একমাত্র আধুনিক চর্ম ক্লিনিক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1003',
        name: 'ডাঃ ফারহানা ইয়াসমিন (চর্ম ও যৌন বিশেষজ্ঞ)',
        degrees: 'MBBS, MD (Dermatology), PGT (Cosmetology - Thailand)',
        hospitalAffiliation: 'কনসালটেন্ট (চর্ম), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01824-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মহিলা ও শিশুদের স্কিন কেয়ার',
        experienceYears: 11,
        specialties: [
            'মহিলাদের মেছতা, ব্রণের লালচে দাগ & ফাঙ্গাল ইনফেকশন',
            'শিশুদের চর্মরোগ, চুলকানি & এটোমিক ডার্মাটাইটিস',
            'ত্বকের উজ্জ্বলতা বৃদ্ধিতে লাইট থেরাপি ও গ্লো পিল'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, উইমেন ডার্মা ক্লিনিক, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের চর্ম ও অ্যালার্জি রোগ বিশেষজ্ঞ ও ডার্মাটো-কসমোটোলজিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1004',
        name: 'বীরগঞ্জ স্কিন, এলার্জি & যৌন চিকিৎসা কেন্দ্র',
        degrees: 'চর্ম রোগ ও পুরুষ যৌন স্বাস্থ্য চেম্বার',
        hospitalAffiliation: 'বীরগঞ্জ রয়্যাল ডায়াগনস্টিক অ্যান্ড স্পেশালিস্ট সেন্টার',
        phone: '01745-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 10,
        specialties: [
            'দাউদ, চুলকানি & খোসপাঁচড়া স্থায়ী নিরাময়',
            'যৌন সমস্যা, স্বপ্নদোষ & শারীরিক দুর্বলতার চিকিৎসা',
            'ত্বকের কালো দাগ ও আঁচিল অপসারণ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, মেইন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে অভিজ্ঞ চর্ম ও যৌন রোগ চিকিৎসকের নিয়মিত চিকিৎসা সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1005',
        name: 'পার্বতীপুর ডার্মাটোলজি & সেক্সোলজি চেম্বার',
        degrees: 'MBBS, DTMH, PGT (Skin & VD)',
        hospitalAffiliation: 'কনসালটেন্ট (চর্ম ও যৌন), পার্বতীপুর জংশন হাসপাতাল',
        phone: '01925-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 12,
        specialties: [
            'দীর্ঘদিনের পুরোনো চুলকানি ও ফাঙ্গাল ছত্রাক ইনফেকশন',
            'যৌনবাহিত রোগ (STD) সিফিলিস & গনোরিয়ার গোপন চিকিৎসা',
            'নখের রোগ, শ্বেতী রোগ (Vitiligo) ও কুষ্ঠ রোগ সমাধান'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর রেলওয়ে বাসস্ট্যান্ড মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে অভিজ্ঞ চর্ম ও যৌন রোগ বিশেষজ্ঞ ডাক্তার দ্বারা সম্পূর্ণ গোপনীয়তায় চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1006',
        name: 'ফুলবাড়ী সানরাইজ স্কিন কেয়ার চেম্বার',
        degrees: 'MBBS, FCPS (Dermatology Part-II)',
        hospitalAffiliation: 'সিনিয়র ডক্টর (চর্মরোগ), ফুলবাড়ী জেনারেল ল্যাব',
        phone: '01756-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'এলার্জি, চর্ম & হরমোন স্কিন কেয়ার',
        experienceYears: 9,
        specialties: [
            'খাদ্য ও ঋতুভিত্তিক এলার্জি ও চর্মের লাল দাগ নিরাময়',
            'হরমোনজনিত মুখে অতিরিক্ত লোম গজানো সমস্যা',
            'মেছতা ও রোদে পোড়া কালচে ছোপ ছোপ দাগ দূরীকরণ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ডক্টর ডায়ালগ রুম, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে স্কিন এলার্জি ও যৌন স্বাস্থ্যের নির্ভরযোগ্য চিকিৎসালয়।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1007',
        name: 'নবাবগঞ্জ ওরাল & ডার্মা কেয়ার ক্লিনিক',
        degrees: 'চর্ম রোগ ও সেক্সুয়াল মেডিসিন সেন্টার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ পয়েন্ট',
        phone: '01837-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 8,
        specialties: [
            'খোসপাঁচড়া, এলার্জিক চর্ম ফুসকুড়ি',
            'যৌন দুর্বলতা ও হরমোন সমস্যা',
            'ত্বকের অ্যালার্জি টেস্ট'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে চর্মরোগ ও যৌন ব্যাধির আধুনিক চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ স্কিন & সেক্স কেয়ার',
        degrees: 'MBBS, DDV (Chittagong)',
        hospitalAffiliation: 'সিনিয়র কনসালটেন্ট, সেতাবগঞ্জ ডক্টরস পয়েন্ট',
        phone: '01947-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 11,
        specialties: [
            'চুল পড়া ও খুশকি সমস্যা সমাধান',
            'দাদ ও একজিমা দ্রুত নিরাময়',
            'যৌন সমস্যা ও পরামর্শ কেন্দ্র'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে চুলকানি, দাদ ও পুরুষের গোপন সমস্যার সমাধান বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1009',
        name: 'চিরিরবন্দর ডার্মা হেলথ সেন্ট্রাল',
        degrees: 'চর্ম ও যৌন রোগ প্রাথমিক কনসালট্যান্ট',
        hospitalAffiliation: 'চিরিরবন্দর মেডিকেল কেয়ার',
        phone: '01767-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 7,
        specialties: [
            'দাদ, ফুসকুড়ি ও এলার্জি ফাস্ট এইড',
            'ত্বকের এলার্জি ড্রপ ও অয়েন্টমেন্ট পরামর্শ',
            'গোপন যৌন সমস্যার পরামর্শ'
        ],
        visitingFee: 400,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে চর্ম ও যৌন রোগের সাশ্রয়ী পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1010',
        name: 'ঘোড়াঘাট স্কিন অ্যান্ড যৌন স্বাস্থ্য ক্লিনিক',
        degrees: 'MBBS, PGT (Skin & VD)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড স্পেশালিস্ট',
        phone: '01857-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'দাদ ও ছত্রাক ইনফেকশন প্রতিরোধ',
            'মেছতা ও স্থায়ী ছোপ ছোপ দাগ',
            'যৌন স্বাস্থ্য ও বিবাহোত্তর পরামর্শ'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (সোম ও বৃহস্পতিবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট বাসস্ট্যান্ড মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ দন্ত ও চর্ম রোগের গোপন চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'der_1011',
        name: 'কাহারোল কান্তনগর চর্ম & এলার্জি কেয়ার',
        degrees: 'চর্ম রোগ ফার্স্ট এইড ও পরামর্শ চেম্বার',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01958-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'চর্ম, এলার্জি & যৌন রোগ বিশেষজ্ঞ',
        experienceYears: 6,
        specialties: [
            'চুলকানি ও ফুসকুড়ি দ্রুত আরাম',
            'এলার্জি খাবার পরামর্শ ও টেস্ট',
            'ত্বকের যত্নে পরামর্শ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ রোগীদের সাশ্রয়ী চর্মরোগ সেবা।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function DermatologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_DERMATOLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল চর্ম ও যৌন সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchDermatologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/dermatology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_DERMATOLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_DERMATOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDermatologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/dermatology`, {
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

    const filteredList = doctorList.filter(doc => {
        const matchesSearch = 
            doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.phone.includes(searchTerm) ||
            (doc.degrees && doc.degrees.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (doc.hospitalAffiliation && doc.hospitalAffiliation.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (doc.serviceType && doc.serviceType.toLowerCase().includes(searchTerm.toLowerCase())) ||
            doc.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (doc.specialties && doc.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())));
        
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || doc.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল চর্ম ও যৌন সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/60 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-indigo-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-indigo-700">
                    <FiCheckCircle className="w-4 h-4 text-purple-300" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-indigo-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-indigo-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>চর্ম ও যৌন রোগ বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiShield className="w-4 h-4 text-purple-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল চর্ম, এলার্জি & যৌন স্বাস্থ্য ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        চর্ম ও যৌন রোগ বিশেষজ্ঞ (Dermatologist & Venereologist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-purple-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        একজিমা, সোরাইয়াসিস, ব্রণ, মেছতা, পিআরপি হেয়ার কেয়ার, স্থায়ী দাদ ও গোপন যৌন ব্যাধি বিশেষজ্ঞ ডাক্তারদের চেম্বার সময়সূচী ও সিরিয়াল নম্বর।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ডাক্তারের নাম, ডিগ্রি, এলাকা বা বিষয় লিখে খুঁজুন..."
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
                
                {/* Category Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {DERMATOLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-indigo-950 text-white shadow-md'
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
                        <span>উপলব্ধ চর্ম ও যৌন রোগ বিশেষজ্ঞ</span>
                        <span className="bg-purple-100 text-purple-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Dermatology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-indigo-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">চর্ম চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো চর্ম ও যৌন রোগ বিশেষজ্ঞ পাওয়া যায়নি</h3>
                        <p className="text-xs text-gray-500 font-medium">অন্য কোনো উপজেলা বা ক্যাটাগরি দিয়ে চেষ্টা করুন।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredList.map((doc) => (
                            <div 
                                key={doc.id} 
                                className="bg-white rounded-3xl border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
                            >
                                <div className="p-5 space-y-4">
                                    
                                    {/* Profile Header */}
                                    <div className="flex items-start space-x-4">
                                        <img 
                                            src={doc.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-900 text-[10px] font-black border border-purple-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-indigo-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-indigo-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-indigo-700 w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{doc.upazila}, {doc.district}</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Specialties */}
                                    <div className="space-y-1.5">
                                        <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">বিশেষ সেবা:</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {doc.specialties && doc.specialties.slice(0, 3).map((spec, i) => (
                                                <span key={i} className="px-2.5 py-1 rounded-xl bg-gray-100 text-gray-800 text-[11px] font-bold border border-gray-200">
                                                    {spec}
                                                </span>
                                            ))}
                                            {doc.specialties && doc.specialties.length > 3 && (
                                                <span className="px-2 py-1 rounded-xl bg-indigo-50 text-indigo-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-indigo-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-indigo-950 bg-indigo-50 px-2.5 py-1 rounded-xl">
                                            {doc.visitingFee ? `৳${doc.visitingFee}` : 'আলোচনা সাপেক্ষে'}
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
                                        href={`tel:${doc.phone}`}
                                        className="w-full py-2.5 px-3 rounded-xl bg-indigo-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <DermatologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <DermatologyDetailModal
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
