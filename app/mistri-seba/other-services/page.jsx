'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, FiXCircle, 
    FiBriefcase, FiDollarSign, FiPlusCircle, FiArrowLeft, FiGrid, FiSettings
} from 'react-icons/fi';
import OtherServicesFormModal from '../../../src/features/otherServices/components/OtherServicesFormModal';
import OtherServicesDetailModal from '../../../src/features/otherServices/components/OtherServicesDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const OTHER_SERVICE_CATEGORIES = [
    'সকল সেবাসমূহ',
    'জেনারেটর ও ওয়াটার পাম্প/মোটর সার্ভিস',
    'সোলার, আইপিএস ও ব্যাটারি সল্যুশন',
    'গ্যাস চুলহা ও কিচেন অ্যাপ্লায়েন্স',
    'ওয়াটার পিউরিফায়ার ও আরও (RO) সার্ভিস',
    'ওয়াশিং মেশিন সার্ভিসিং',
    'লকস্মিথ ও চাবি মেকার',
    'সাউন্ড সিস্টেম ও কার ওয়াশার সার্ভিস',
    'সেলাই মেশিন ও ইন্ডাষ্ট্রিয়াল ইক্যুইপমেন্ট'
];

const FALLBACK_OTHER_LIST = [
    {
        id: 'oth_1001',
        name: 'মোঃ আজহারুল ইসলাম (জেনারেটর, ওয়াটার মোটর ও ডিজেল ইঞ্জিনিয়ার)',
        phone: '01716-112233',
        alternatePhone: '01814-556677',
        photo: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জেনারেটর ও ওয়াটার পাম্প/মোটর সার্ভিস',
        experienceYears: 11,
        specialties: [
            'ডিজেল ও পেট্রোল ক্যানোপি জেনারেটর সার্ভিসিং ও ওভারহোলিং',
            'বাসাবাড়ি ও সাবমার্সিবল ওয়াটার মোটর/পাম্প মেরামত ও কয়েল ওয়াইন্ডিং',
            'স্বয়ংক্রিয় অটো-স্টার্ট (ATS Panel) কন্ট্রোল সিস্টেম ফিটিং'
        ],
        dailyWage: 600,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'কেবি রোড, ইঞ্জিনিয়ারিং ওয়ার্কশপ মার্কেট, দিনাজপুর সদর',
        isAvailable: true,
        description: '১১ বছরের অভিজ্ঞ মেকানিক্যাল ও ইলেকট্রিক্যাল হেভি মোটর ইঞ্জিনিয়ার। কারখানার জেনারেটর, বাসা ও অটো-পাম্প ওভারহোলিং ও মোটর কয়েল রিওয়াইন্ডিংয়ে বিশ্বস্ত নাম।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'oth_1002',
        name: 'মোঃ শরিফুল ইসলাম (আইপিএস, ইউপিএস ও সোলার প্যানেল টেকনিশিয়ান)',
        phone: '01728-334455',
        alternatePhone: '01919-667788',
        photo: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সোলার, আইপিএস ও ব্যাটারি সল্যুশন',
        experienceYears: 9,
        specialties: [
            'সোলার সিস্টেম ইনস্টলেশন, অন-গ্রিড/অফ-গ্রিড ইনভার্টার ফিক্স',
            'আইপিএস (IPS) ও সাইনওয়েভ ইনভার্টার বোর্ড মেকানিক্স',
            'টিউবুলার ব্যাটারি ওয়াটার টপ-আপ, ডিসচার্জ টিউনিং ও রিচার্জ কেয়ার'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'গনেশতলা, রিনিউয়েবল পাওয়ার কেয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'বাসাবাড়ি ও অফিসের আইপিএস সার্কিট বোর্ড মেরামত, সোলার প্যানেল ও চার্জ কন্ট্রোলার কনফিগারেশন দ্রুত সম্পন্ন করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1003',
        name: 'মোঃ আল-আমিন (গ্যাস স্টোভ, ওভেন ও কিচেন চিমনি এক্সপার্ট)',
        phone: '01832-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গ্যাস চুলহা ও কিচেন অ্যাপ্লায়েন্স',
        experienceYears: 7,
        specialties: [
            'এলপিজি ও অটো-ইগনিশন গ্যাস স্টোভ (Gas Stove) মেরামত',
            'মাইক্রোওয়েভ ওভেন (Microwave Oven) হিট প্রবলেম ও গ্লাস রিপ্লেসমেন্ট',
            'কিচেন হুড/চিমনি অটো-ক্লিন ও ফিল্টার সার্ভিস'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ পুরানো বাসস্ট্যান্ড সংলগ্ন হোম অ্যাপ্লায়েন্স সার্ভিস, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ ও আশপাশে বাসায় গিয়ে গ্যাস চুলার লিক ফিক্সেশন, ইগনিশন স্পার্ক মেকানিক্স ও মাইক্রোওয়েভ ওভেনের সার্কিট মেরামত করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1004',
        name: 'মোঃ পারভেজ হোসেন (ওয়াটার ফিল্টার ও ওয়াটার পিউরিফায়ার স্পেশালিস্ট)',
        phone: '01743-990011',
        alternatePhone: '01612-445566',
        photo: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওয়াটার পিউরিফায়ার ও আরও (RO) সার্ভিস',
        experienceYears: 8,
        specialties: [
            'RO ওয়াটার ফিল্টার ইনস্টলেশন ও মেমব্রেন (Membrane) চেঞ্জ',
            'ইউভি (UV) ও আলকালাইন কেমিক্যাল পিপি ফিল্টার সার্ভিসিং',
            'ওয়াটার পিউরিফায়ার পাম্প ও টিডিএস (TDS) অ্যাডজাস্টমেন্ট'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর রূপালী প্লাজা, পিওর ওয়াটার কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'সব ব্র্যান্ডের (Kent, Pureit, Lan Shan, Heron) রিভার্স অসমোসিস (RO) ওয়াটার পিউরিফায়ারের ফিল্টার মেমব্রেন ও পাম্প মেরামত করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1005',
        name: 'মোঃ ফারুক হোসেন (ওয়াশিং মেশিন ও ড্রায়ার মেকানিক)',
        phone: '01927-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ওয়াশিং মেশিন সার্ভিসিং',
        experienceYears: 10,
        specialties: [
            'ফ্রন্ট লোড ও টপ লোড অটোমেটিক ওয়াশিং মেশিন মেরামত',
            'ওয়াশিং মেশিন ড্রাম নয়েজ, বেল্ট রিপ্লেসমেন্ট ও ওয়াটার ড্রেন ফিক্স',
            'স্মার্ট ওয়াশিং মেশিন পিসিবি (PCB) সার্কিট বোর্ড সার্ভিস'
        ],
        dailyWage: 550,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'বাহাদুর বাজার, ইলেক্ট্রিক্যাল ও মেকানিক্স পয়েন্ট, দিনাজপুর সদর',
        isAvailable: true,
        description: 'স্যামসাং, এলজি, ওয়ালটন ও সিঙ্গার ওয়াশিং মেশিনের ওয়াটার লিক, ড্রাম ভাইব্রেশন ও সার্কিট জনিত ত্রুটি নিখুঁতভাবে সার্ভিস করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1006',
        name: 'মোঃ কামরুল ইসলাম (লকস্মিথ ও সেফ চাবি মাস্টার)',
        phone: '01719-887766',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80',
        serviceType: 'লকস্মিথ ও চাবি মেকার',
        experienceYears: 15,
        specialties: [
            'সব ধরনের ডিজিটাল লক, ডোর লক ও লকার মাস্টার চাবি মেকার',
            'গাড়ি, মোটরসাইকেল ও বাসার হারিয়ে যাওয়া চাবি তৈরি',
            'সেফ/লকার (Vault) আনলকিং ও কম্বিনেশন পাসওয়ার্ড ফিক্স'
        ],
        dailyWage: 400,
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'লিলি মোড়, মাস্টার কি পয়েন্ট, দিনাজপুর সদর',
        isAvailable: true,
        description: '১৫ বছরের বিশ্বস্ত লকস্মিথ। বাড়ি, গাড়ি, ক্যাশ বাক্স ও ডিজিটাল লকের ডুপ্লিকেট চাবি তৈরি ও জরুরি আনলক সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1007',
        name: 'মোঃ জসিম উদ্দিন (সাউন্ড, সাউন্ড সিস্টেম ও প্রেসার ওয়াশার স্পেশালিস্ট)',
        phone: '01817-665544',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সাউন্ড সিস্টেম ও কার ওয়াশার সার্ভিস',
        experienceYears: 6,
        specialties: [
            'অডিও অ্যাম্পলিফায়ার, মিক্সার বোর্ড ও সাউন্ড বক্স সার্ভিস',
            'হাই প্রেসার ওয়াটার ক্লিনার (Pressure Washer Pump) মেকানিক',
            'ইভেন্ট সাউন্ড মাইক ও স্পিকার সেটআপ সাপোর্ট'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা, ডিজিটাল সাউন্ড ও টেক কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'সাউন্ড সিস্টেম অ্যাম্পলিফায়ার মিক্সার সার্ভিস এবং ওয়াশ পয়েন্টের হাই-প্রেসার ওয়াটার পাম্প দ্রুত মেরামত করে থাকি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1008',
        name: 'মোঃ রাজীব হোসেন (সিসিং ও কার ডেকোরেশন ইলেকট্রিক কেয়ার)',
        phone: '01915-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অটোমোবাইল একসেসোরিজ ও অন্যান্য ইলেকট্রিক',
        experienceYears: 8,
        specialties: [
            'কার অডিও অ্যান্ডয়েড প্লেয়ার ও রিভার্স ক্যামেরা ইনস্টলেশন',
            'গাড়ির সিকিউরিটি অ্যালার্ম, হর্ন ও হিডেন ট্র্যাকার ফিটিং',
            'সব ধরনের ছোট ইলেকট্রনিক গ্যাজেট মেরামত'
        ],
        dailyWage: 450,
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর লিঙ্ক রোড, অটো গ্যাজেট টেকনোলজি, দিনাজপুর',
        isAvailable: true,
        description: 'গাড়ির অ্যান্ডয়েড ডিসপ্লে মিউজিক সিস্টেম ফিটিং ও ইলেকট্রিক শর্টসার্কিট ফিক্সিংয়ের অভিজ্ঞ কারিগর।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1009',
        name: 'মোঃ জাহিদ মেকানিক (ইন্ডাস্ট্রিয়াল সেলাই মেশিন ও মেকানিক্যাল সার্ভিস)',
        phone: '01736-554433',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সেলাই মেশিন ও ইন্ডাষ্ট্রিয়াল ইক্যুইপমেন্ট',
        experienceYears: 12,
        specialties: [
            'জুকি, সিঙ্গার ও জ্যাক ইন্ডাস্ট্রিয়াল সেলাই মেশিন ওভারহোলিং',
            'মেকানিক্যাল মোটর, বেল্ট টিউনিং ও নিডেল টাইমিং সেটআপ',
            'গার্মেন্টস ও টেইলার্স সুইং মেশিন সার্ভিসিং'
        ],
        dailyWage: 500,
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, মেকানিক ওয়ার্কশপ, দিনাজপুর',
        isAvailable: true,
        description: 'দর্জি দোকান ও ফেব্রিক ওয়ার্কশপের ইন্ডাস্ট্রিয়াল জুকি সেলাই মেশিন ওভারহোলিং ও টাইম সেটআপ নিখুঁতভাবে সার্ভিস করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1010',
        name: 'মোঃ তারেক রহমান (রাইস কুকার, ইন্ডাকশন ও ব্লেন্ডার মেরামতকারী)',
        phone: '01845-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হোম কিচেন ছোট ইলেকট্রনিক্স',
        experienceYears: 7,
        specialties: [
            'ইন্ডাকশন ও ইনফ্রারেড কুকার (Induction Cooker) কোয়েল চেঞ্জ',
            'রাইস কুকার (Rice Cooker) থার্মোস্ট্যাট ও হিট সুইচ ফিক্স',
            'ব্লেন্ডার, জুসার ও কারি কুকার কয়েল সোল্ডারিং'
        ],
        dailyWage: 400,
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বাজার, ইলেকট্রনিক্স সার্ভিস সেন্টার, দিনাজপুর',
        isAvailable: true,
        description: 'রাইস কুকার গরম না হওয়া, ইন্ডাকশন কুকারের E0/E1 এরর কোড সমাধান এবং ব্লেন্ডার মোটর টিউনিং করি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'oth_1011',
        name: 'মোঃ সাইদুল ইসলাম (পোল্ট্রি ও ডেইরি ফার্ম ইক্যুইপমেন্ট মেকানিক)',
        phone: '01756-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ফার্ম ও এগ্রো ইক্যুইপমেন্ট মেকানিক',
        experienceYears: 9,
        specialties: [
            'ডেইরি ফার্ম মিল্কিং মেশিন ও ফগিং ফ্যান সার্ভিস',
            'ইনকিউবেটর অটো-টেম্পারেচার সার্কিট ও হিট কন্ট্রোলার',
            'পোল্ট্রি ফিড মিক্সার ও ফিড গ্রাইন্ডার মোটর মেরামত'
        ],
        dailyWage: 550,
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল এগ্রো সার্ভিস পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোল ও আশেপাশের ডেইরি এবং পোল্ট্রি খামারের ইনকিউবেটর, ফ্যান এবং মোটর মেকানিক্স হোম সার্ভিস দিয়ে থাকি।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function OtherServicesPage() {
    const [mistriList, setMistriList] = useState(FALLBACK_OTHER_LIST);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল সেবাসমূহ');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedMistri, setSelectedMistri] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchOtherServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/other-services?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setMistriList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setMistriList(FALLBACK_OTHER_LIST);
        } catch (err) {
            setMistriList(FALLBACK_OTHER_LIST);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOtherServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/other-services`, {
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
        const matchesCategory = selectedCategory === 'সকল সেবাসমূহ' || mistri.serviceType === selectedCategory;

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
                        className="inline-flex items-center space-x-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>বিশেষজ্ঞ সার্ভিস নিবেশন করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiSettings className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা বিশেষায়িত ও মেকানিক্যাল সার্ভিস ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        অন্যান্য মেকানিক ও বিশেষায়িত সার্ভিস ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        জেনারেটর, সোলার, ওয়াটার পিউরিফায়ার, ওয়াশিং মেশিন, লকস্মিথ, গ্যাস চুলহা ও বিভিন্ন ইক্যুইপমেন্ট মেকানিকদের সরাসরি মোবাইল নম্বরসহ এক ক্লিকে কল করুন।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="নাম, এলাকা বা জেনারেটর/ওভেন ইত্যাদি সার্ভিস লিখে খুঁজুন..."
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
                
                {/* Specialty Pill Quick Filters */}
                <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
                    <div className="flex space-x-2">
                        {OTHER_SERVICE_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-emerald-800 text-white shadow-md'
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
                        <span>উপলব্ধ মেকানিক ও টেকনিশিয়ান তালিকা</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Mistris */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-700 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">বিশেষায়িত মেকানিক তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiGrid className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো সার্ভিস প্রোভাইডার পাওয়া যায়নি</h3>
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
                                            src={mistri.photo || 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80'} 
                                            alt={mistri.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-black border border-emerald-100">
                                                    {mistri.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-700 transition-colors">
                                                {mistri.name}
                                            </h3>
                                            <p className="text-[11px] font-extrabold text-emerald-700 truncate">
                                                {mistri.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-600 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-[10px] font-black">
                                                    +{mistri.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-emerald-600 w-3.5 h-3.5" />
                                            <span>সার্ভিস ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <OtherServicesFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <OtherServicesDetailModal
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
