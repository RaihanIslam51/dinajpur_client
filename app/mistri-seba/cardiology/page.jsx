'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiHeart, FiClock, FiActivity
} from 'react-icons/fi';
import CardiologyFormModal from '../../../src/features/cardiology/components/CardiologyFormModal';
import CardiologyDetailModal from '../../../src/features/cardiology/components/CardiologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const CARDIOLOGY_CATEGORIES = [
    'সকল হৃদরোগ সেবা',
    'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
    'ইকোকার্ডিওগ্রাফি & ইসিজি ডায়াগনস্টিক',
    'জরুরি হার্ট অ্যাটাক & সিসিইউ কেয়ার',
    'এনজিওগ্রাম & পেসমেকার কেয়ার'
];

const FALLBACK_CARDIOLOGY_DATA = [
    {
        id: 'car_1001',
        name: 'ডাঃ প্রফেসর মোঃ মোস্তফা কামাল',
        degrees: 'MBBS, FCPS (Cardiology), MD (Cardiology)',
        hospitalAffiliation: 'প্রাক্তন প্রধান & কনসালটেন্ট (কার্ডিওলজি), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01712-445566',
        alternatePhone: '01815-778899',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 20,
        specialties: [
            'উচ্চ রক্তচাপ & হার্ট অ্যাটাক পরবর্তী পুনর্বাসন',
            '২ডি কালার ডপলার ইকোকার্ডিওগ্রাম বিশেষজ্ঞ',
            'এনজিনা, বুক ব্যথা ও হার্ট ফেলিউর ম্যানেজমেন্ট'
        ],
        visitingFee: 1000,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, হার্ট কেয়ার কনসালটেশন সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২০ বছরের অভিজ্ঞ সিনিয়র হৃদরোগ বিশেষজ্ঞ। উচ্চ রক্তচাপ, হার্ট ব্লক, বুকে চাপ অনুভূত হওয়া এবং জটিল অ্যাথেরোস্ক্লেরোসিসের আধুনিক চিকিৎসা সেবা প্রদান করেন।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'car_1002',
        name: 'দিনাজপুর হার্ট ফাউন্ডেশন & কার্ডিয়াক ইউনিট',
        degrees: 'বিশেষায়িত হৃদরোগ ডায়াগনস্টিক ও আইসিইউ/সিসিইউ হাসপাতাল',
        hospitalAffiliation: 'দিনাজপুর ন্যাশনাল হার্ট ফাউন্ডেশন ট্রাস্ট',
        phone: '01730-556677',
        alternatePhone: '01918-990011',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জরুরি হার্ট অ্যাটাক & সিসিইউ কেয়ার',
        experienceYears: 15,
        specialties: [
            '২৪ ঘণ্টা জরুরি সিসিইউ (CCU) & ডিজিটাল বেড সাপোর্ট',
            'ডিজিটাল ইসিজি, ইটিটি (ETT) & কালার ইকো',
            'জরুরি কার্ডিয়াক অ্যাম্বুলেন্স ও অক্সিজেন ব্যাংক'
        ],
        visitingFee: 800,
        chamberTime: '২৪ ঘণ্টা জরুরি সেবা ও চেম্বার সকাল ১০:০০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, হার্ট ফাউন্ডেশন ভবন, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুর জেলার সর্বাধুনিক বিশেষায়িত হৃদরোগ হাসপাতাল। সিসিইউ, ইসিজি, ইকো ও অন-কল কার্ডিওলজিস্ট সাপোর্ট দিনরাত ২৪ ঘণ্টা উপলব্ধ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1003',
        name: 'ডাঃ মোঃ আতিকুর রহমান (কার্ডিওলজিস্ট)',
        degrees: 'MBBS, D-CARD (NICVD, Dhaka)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (কার্ডিওলজি), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01821-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইকোকার্ডিওগ্রাফি & ইসিজি ডায়াগনস্টিক',
        experienceYears: 14,
        specialties: [
            'জন্মগত হৃদরোগ ও ভালভ রোগ নির্ণয়',
            '২৪ ঘণ্টা হোল্টার মনিটরিং & পেসমেকার ফলোআপ',
            'ডায়াবেটিস ও থাইরয়েডজনিত হৃদরোগ সচেতনতা'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, সেন্ট্রাল ডায়াগনস্টিক অ্যান্ড হার্ট সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'জাতীয় হৃদরোগ ইনস্টিটিউট (NICVD) হতে ডিপ্লোমাধারী কার্ডিওলজিস্ট। ইকো ও ডিজিটাল ইসিজি ট্র্যাকিংয়ে বিশেষভাবে পারদর্শী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1004',
        name: 'বীরগঞ্জ হার্ট কেয়ার & কার্ডিও ক্লিনিক',
        degrees: 'হৃদরোগ ডায়াগনস্টিক ও বিশেষজ্ঞ পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'বীরগঞ্জ রয়্যাল হেলথ স্পেশালিস্ট সেন্টার',
        phone: '01742-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 10,
        specialties: [
            'হাইপারটেনশন (উচ্চ রক্তচাপ) ক্লিনিক',
            'কম্পিউটারাইজড ইসিজি ও ব্লাড গ্যাস এনালাইসিস',
            'জরুরি ফাস্ট এইড ও কার্ডিয়াক রেফারেল'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৩:০০ - সন্ধ্যা ৭:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, স্টেশন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জ উপজেলায় রোগীদের জন্য অভিজ্ঞ কার্ডিওলজিস্টের নিয়মিত চেম্বার ও ডিজিটাল ইসিজি সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1005',
        name: 'পার্বতীপুর কার্ডিয়াক ডায়াগনস্টিক & ইসিজি সেন্টার',
        degrees: 'হৃদরোগ ইমেজিং ও পেসমেকার ক্লিনিক',
        hospitalAffiliation: 'পার্বতীপুর জংশন জেনারেল হেলথকেয়ার',
        phone: '01922-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'এনজিওগ্রাম & পেসমেকার কেয়ার',
        experienceYears: 12,
        specialties: [
            'পেসমেকার ইমপ্লান্টেশন পরবর্তী মনিটরিং',
            'এনজিওগ্রাম পরবর্তী কন্টিনিউয়াস কার্ডিয়াক কেয়ার',
            'লিপেড প্রোফাইল ও কোলেস্টেরল নিয়ন্ত্রণ'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, ডায়াবেটিক অ্যান্ড কার্ডিয়াক পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে আধুনিক কার্ডিয়াক ট্র্যাকিং ও হৃদরোগীদের নিয়মিত চেকআপ সেবাদানকারী নির্ভরযোগ্য প্রতিষ্ঠান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1006',
        name: 'ফুলবাড়ী হৃদরোগ কনসালটেশন সেন্টার',
        degrees: 'MBBS, MD (Cardiology)',
        hospitalAffiliation: 'কনসালটেন্ট কার্ডিওলজিস্ট, ফুলবাড়ী ক্রিসেন্ট হাসপাতাল',
        phone: '01753-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 9,
        specialties: [
            'বুক ধড়ফড় করা ও শ্বাসকষ্টের বিশেষজ্ঞ চিকিৎসা',
            'ইসিজি রিপোর্ট তাৎক্ষণিক মূল্যায়ন',
            'স্ট্রোক ও হার্ট অ্যাটাক ঝুঁকি কমানো'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ১০:০০ - দুপুর ২:০০ ও বিকাল ৫:০০ - রাত ৮:০০',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ক্রিসেন্ট কমপ্লেক্স, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে কম খরচে হৃদরোগীদের সঠিক ডায়াগনোসিস ও চিকিৎসা পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1007',
        name: 'নবাবগঞ্জ কার্ডিয়াক কেয়ার ইউনিট',
        degrees: 'ডিজিটাল ইসিজি & ইকো পয়েন্ট',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল ডক্টরস চেম্বার',
        phone: '01834-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইকোকার্ডিওগ্রাফি & ইসিজি ডায়াগনস্টিক',
        experienceYears: 8,
        specialties: [
            'ডিজিটাল ১২-লিড ইসিজি সার্ভিস',
            'কালার ডপলার হার্ট ম্যাপিং',
            'জরুরি অক্সিজেন ও কার্ডিয়াক অ্যাম্বুলেন্স'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ সদর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জ উপজেলায় জরুরি ইসিজি ও হৃদরোগ পরামর্শ চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ হার্ট & ডায়াবেটিক সেন্টার',
        degrees: 'MBBS, D-CARD, CCD (BIRDEM)',
        hospitalAffiliation: 'সিনিয়র কনসালটেন্ট, সেতাবগঞ্জ কার্ডিয়াক হেলথ পয়েন্ট',
        phone: '01944-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 11,
        specialties: [
            'ডায়াবেটিসজনিত হৃদরোগ জটিলতা নিরসন',
            'রক্তচাপ নিয়ন্ত্রণ ও ইসিজি সেশন',
            'লাইফস্টাইল ও ডায়েট ম্যানেজমেন্ট'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে হৃদরোগ ও ডায়াবেটিস রোগীদের একই ছাদের নিচে পূর্ণাঙ্গ স্বাস্থ্য সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1009',
        name: 'চিরিরবন্দর কার্ডিয়াক প্রাথমিক সেবা সেন্টার',
        degrees: 'জরুরি কার্ডিয়াক ফার্স্ট এইড ও ডায়াগনস্টিক',
        hospitalAffiliation: 'চিরিরবন্দর মডার্ন ডিজিটাল ল্যাব',
        phone: '01764-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'জরুরি হার্ট অ্যাটাক & সিসিইউ কেয়ার',
        experienceYears: 7,
        specialties: [
            'জরুরি বুক ব্যথার ইসিজি স্ক্রিনিং',
            'জরুরি অক্সিজেন ও ফার্স্ট এইড স্ট্যাবিলাইজেশন',
            'মেডিকেল কলেজ হাসপাতালে দ্রুত রেফারাল সাপোর্ট'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে হৃদরোগের প্রাথমিক ইসিজি ও জরুরি রোগীকে নিরাপদ রেফারেল সাপোর্ট প্রদানকারী কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1010',
        name: 'ঘোড়াঘাট হার্ট স্পেশালিস্ট পয়েন্ট',
        degrees: 'MBBS, FCPS (Cardiology Part-II), D-CARD',
        hospitalAffiliation: 'ঘোড়াঘাট জেনারেল ডিজিটাল ডায়াগনস্টিক',
        phone: '01854-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হৃদরোগ বিশেষজ্ঞ ও কনসালটেন্ট',
        experienceYears: 10,
        specialties: [
            'অতিরিক্ত এনজাইনা ও শ্বাসকষ্টের কনসালটেশন',
            'কোলেস্টেরল ট্রাইগ্লিসারাইড ম্যানেজমেন্ট',
            'ইসিজি ও হার্ট সাউন্ড মনিটরিং'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনিবার ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে নিয়মিত হৃদরোগ কনসালটেশন ও উচ্চমানের ডায়াগনস্টিক সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'car_1011',
        name: 'কাহারোল কান্তনগর কার্ডিয়াক ক্লিনিক',
        degrees: 'হৃদরোগ ইসিজি ও স্বাস্থ্য সচেতনতা সেন্টার',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01955-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইকোকার্ডিওগ্রাফি & ইসিজি ডায়াগনস্টিক',
        experienceYears: 6,
        specialties: [
            'ডিজিটাল কম্পিউটারে ইসিজি রিপোর্ট',
            'উচ্চ রক্তচাপ পরীক্ষা ও কার্ডিয়াক ডায়েট টিপস',
            'জরুরি প্রাথমিক ঔষধ ও চেম্বার সেটিং'
        ],
        visitingFee: 500,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও বয়স্ক রোগীদের জন্য সাশ্রয়ী হৃদরোগ পরীক্ষা ও পরামর্শ সেবা।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function CardiologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_CARDIOLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল হৃদরোগ সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchCardiologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/cardiology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_CARDIOLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_CARDIOLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCardiologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/cardiology`, {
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
        const matchesCategory = selectedCategory === 'সকল হৃদরোগ সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-red-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-red-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-red-800 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-red-800 hover:bg-red-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>হৃদরোগ বিশেষজ্ঞ বা চেম্বার যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-red-950 via-rose-950 to-red-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiHeart className="w-4 h-4 text-red-300 animate-pulse" />
                        <span>দিনাজপুর জেলা প্রফেশনাল হৃদরোগ (Cardiology) ও হার্ট কেয়ার ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        হৃদরোগ বিশেষজ্ঞ ডাক্তার & কার্ডিয়াক কেয়ার ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-rose-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        উচ্চ রক্তচাপ, হার্ট অ্যাটাক পরবর্তী কেয়ার, ইসিজি, ইকোকার্ডিওগ্রাম ও কার্ডিয়াক কনসালট্যান্টদের চেম্বার সময়সূচী এবং সিরিয়াল নম্বর।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ডাক্তারের নাম, ডিগ্রী, এলাকা বা ডায়াগনস্টিক লিখে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-red-400 shadow-md cursor-pointer"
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
                        {CARDIOLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-red-950 text-white shadow-md'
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
                        <span>উপলব্ধ হৃদরোগ বিশেষজ্ঞ ও ডায়াগনস্টিক কেন্দ্র</span>
                        <span className="bg-red-100 text-red-900 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Cardiology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-red-800 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">হৃদরোগ সেবাদাতাদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiHeart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো হৃদরোগ বিশেষজ্ঞ সেবা পাওয়া যায়নি</h3>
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
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-red-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-800 text-[10px] font-black border border-red-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-red-700 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-red-700 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-red-600 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-red-50 text-red-800 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-red-600 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-red-950 bg-red-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-red-800 hover:bg-red-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <CardiologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <CardiologyDetailModal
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
