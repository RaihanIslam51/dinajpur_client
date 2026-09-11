'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiShield, FiClock, FiShoppingBag, FiPercent
} from 'react-icons/fi';
import PharmacyFormModal from '../../../src/features/pharmacy/components/PharmacyFormModal';
import PharmacyDetailModal from '../../../src/features/pharmacy/components/PharmacyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const PHARMACY_CATEGORIES = [
    'সকল ফার্মেসী সেবা',
    '২৪/৭ মডেল ফার্মেসী & হোম ডেলিভারি',
    'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
    'ইনসুলিন, ভ্যাকসিন & কোল্ড চেইন ড্রাগ স্টোর',
    'সার্জিক্যাল সামগ্রী & মেডিকেল ডিভাইস সেন্টার',
    'হোমিওপ্যাথিক & আয়ুর্বেদিক ঔষধালয়'
];

const FALLBACK_PHARMACY_DATA = [
    {
        id: 'phr_1001',
        name: 'লাজ ফার্মা (Lazz Pharma) - দিনাজপুর শাখা',
        degrees: 'ড্রাগ লাইসেন্স নং: DIN-102948 | মডেল ফার্মেসী সার্টিফিকেট',
        hospitalAffiliation: 'প্রোপ্রাইটর: মোঃ রফিকুল ইসলাম (এ গ্রেড ফার্মা বি ফার্ম)',
        phone: '01711-889900',
        alternatePhone: '01822-778899',
        photo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
        serviceType: '২৪/৭ মডেল ফার্মেসী & হোম ডেলিভারি',
        experienceYears: 20,
        specialties: [
            'দিনাজপুর শহরে জরুরি ৩-৫% ডিসকাউন্টে ওষুধ হোম ডেলিভারি',
            '১০০% আসল দেশী-বিদেশী জীবনরক্ষাকারী ড্রাই ও কোল্ড মেডিসিন',
            '২৪ ঘণ্টা এসি মডেল ফার্মেসী ও অভিজ্ঞ ফার্মাসিস্ট সেবা'
        ],
        visitingFee: 5,
        chamberTime: '২৪ ঘণ্টা খোলা (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, এম আব্দুর রহিম মেডিকেল রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুর শহরের বৃহত্তম বিশ্বস্ত দেশী-বিদেশী মডেল ফার্মেসী ও জরুরি হোম ডেলিভারি সার্ভিস।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'phr_1002',
        name: 'লাইফকেয়ার ডায়াবেটিক & ইনসুলিন কোল্ড ড্রাগ সেন্টার',
        degrees: 'বিশেষায়িত ডায়াবেটিস, কোল্ড চেইন ইনসুলিন ও হার্ট মেডিসিন পয়েন্ট',
        hospitalAffiliation: 'পরিচালনা: কেমিস্ট সমিতি দিনাজপুর',
        phone: '01732-556677',
        alternatePhone: '01912-334455',
        photo: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইনসুলিন, ভ্যাকসিন & কোল্ড চেইন ড্রাগ স্টোর',
        experienceYears: 16,
        specialties: [
            'ইনসুলিন ও বায়োলজিক্যাল ভ্যাকসিন আইস বক্সে নিরাপদ সরবরাহ',
            'প্রেসক্রিপশন অনুযায়ী ডায়াবেটিক মেজারিং স্ট্রিপ ও গ্লুকোমিটার',
            'নিয়মিত গ্রাহকদের ফ্রি ব্লাড প্রেসার ও সুগার টেস্ট'
        ],
        visitingFee: 8,
        chamberTime: 'সকাল ৭:৩০ - রাত ১১:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'ডায়াবেটিক হাসপাতাল রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'ডায়াবেটিক ও হার্টের প্রয়োজনীয় ইনসুলিন ও ইনজেকশন সঠিক তাপমাত্রায় সংরক্ষণের নিশ্চয়তা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1003',
        name: 'দিনাজপুর সার্জিক্যাল অ্যান্ড কেয়ার ড্রাগ মল',
        degrees: 'সার্জিক্যাল সামগ্রী, নেবুলাইজার ও অক্সিজেন সিলিন্ডার ডিস্ট্রিবিউটর',
        hospitalAffiliation: 'ম্যানেজার: আলহাজ্ব তানভীর আহমেদ',
        phone: '01833-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1631549912265-d05051a62d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সার্জিক্যাল সামগ্রী & মেডিকেল ডিভাইস সেন্টার',
        experienceYears: 14,
        specialties: [
            'জরুরি অক্সিজেন সিলিন্ডার (রিফিলসহ) ও পোর্টেবল ক্যানুলা ডেলিভারি',
            'হুইলচেয়ার, ওয়াটার বেড, কমোড চেয়ার ও ক্রাচ বিক্রয়/ভাড়া',
            'বিপি মেশিন, ডিজিটাল থার্মোমিটার ও নেবুলাইজার কিট'
        ],
        visitingFee: 10,
        chamberTime: 'সকাল ৮:০০ - রাত ১০:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর রোড, দিনাজপুর সদর',
        isAvailable: true,
        description: 'হাসপাতাল ও ঘরোয়া রোগীদের জন্য প্রয়োজনীয় সর্বাধুনিক সার্জিক্যাল ও মেডিকেল যন্ত্রপাতি।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1004',
        name: 'বীরগঞ্জ মডেল ফার্মা & মেডিসিন কর্নার',
        degrees: 'লাইসেন্স নং: DIN-50341 | গ্রাজুয়েট কেমিস্ট পরিচালিত',
        hospitalAffiliation: 'বীরগঞ্জ কেমিস্ট অ্যাসোসিয়েশন',
        phone: '01744-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
        experienceYears: 12,
        specialties: [
            'বীরগঞ্জ উপজেলায় সকল প্রকার প্রাতঃ ও রাত্রীকালীন ওষুধ সরবরাহ',
            'প্রেসক্রিপশন অনুযায়ী সঠিক ডোজের ঔষধ paquetes',
            'জরুরি শিশু ও বয়স্কদের সিরাপ ও ইনহেলার'
        ],
        visitingFee: 5,
        chamberTime: 'সকাল ৮:০০ - রাত ১১:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, মেইন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে আসল ওষুধ সঠিক মূল্যে পাওয়ার নির্ভরযোগ্য ও পরিচিত রেজিস্টার্ড ফার্মেসী।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1005',
        name: 'পার্বতীপুর জনসেবা ফার্মা & ফার্মাসিউটিক্যালস',
        degrees: 'মডেল ড্রাগ শপ রেজিস্ট্রেশন',
        hospitalAffiliation: 'প্রোপ্রাইটর: মোঃ শরিফুল ইসলাম (ফার্মাসিস্ট)',
        phone: '01922-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80',
        serviceType: '২৪/৭ মডেল ফার্মেসী & হোম ডেলিভারি',
        experienceYears: 15,
        specialties: [
            'পার্বতীপুর জংশন এলাকায় ২৪ ঘণ্টা জরুরী ওষুধ ডেলিভারি',
            'সকল স্কোয়ার, ইনসেপ্টা, বেক্সিমকো ও রেনেটা কোম্পানির ওষুধ',
            'বয়স্ক রোগীদের জন্য সাপ্তাহিক ঔষধ বক্স সার্ভিস'
        ],
        visitingFee: 6,
        chamberTime: '২৪ ঘণ্টা খোলা (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর রেলওয়ে জংশন গেট সংলগ্ন, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে ২৪ ঘণ্টা জরুরি ওষুধ সরবরাহ ও প্রেসক্রিপশন মেটানোর বিশ্বস্ত ড্রাগ হাউস।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1006',
        name: 'ফুলবাড়ী সেন্ট্রাল ড্রাগ হাউস',
        degrees: 'লাইসেন্স নং: DIN-30291',
        hospitalAffiliation: 'প্রোপ্রাইটর: শ্রী সজল কুমার দত্ত',
        phone: '01755-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
        experienceYears: 11,
        specialties: [
            'ফুলবাড়ী বাজারে পাইকারী ও খুচরা আসল ঔষধ বিক্রয়',
            'গ্যাস্ট্রিক, প্রেসার, ডায়াবেটিস ও কিডনি রোগীদের ঔষধ ডিসকাউন্ট',
            'শিশুদের ফুড সম্পূরক ও ফিডিং আনুষঙ্গিক'
        ],
        visitingFee: 5,
        chamberTime: 'সকাল ৮:০০ - রাত ১০:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে ন্যায্য মূল্যে ১ শতভাগ খাঁটি অ্যালোপ্যাথিক ঔষধ বিক্রয় কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1007',
        name: 'নবাবগঞ্জ ফ্রেন্ডস ফার্মা & মেডিকেল কেয়ার',
        degrees: 'ড্রাগ রেজিস্টার্ড রিটেল শপ',
        hospitalAffiliation: 'নবাবগঞ্জ ফার্মা ক্লাস্টার',
        phone: '01831-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1631549912265-d05051a62d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
        experienceYears: 9,
        specialties: [
            'নবাবগঞ্জে প্রেসক্রিপশন অনুযায়ী সঠিক ফার্স্ট এইড ও এন্টিবায়োটিক',
            'স্যালাইন, ও স্যালাইন ও স্যাভিট ড্রিংকস স্টক',
            'ব্লাড প্রেসার মাপা সেবা'
        ],
        visitingFee: 4,
        chamberTime: 'সকাল ৮:৩০ - রাত ১০:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ থানা মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে সাশ্রয়ী ও দ্রুততম সময়ে প্রয়োজনীয় ফার্স্ট এইড ওষুধ প্রাপ্তির স্থান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ মডেল ফার্মেসী',
        degrees: 'লাইসেন্স নং: DIN-40192',
        hospitalAffiliation: 'সেতাবগঞ্জ কেমিস্ট সমিতি',
        phone: '01941-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80',
        serviceType: '২৪/৭ মডেল ফার্মেসী & হোম ডেলিভারি',
        experienceYears: 13,
        specialties: [
            'সেতাবগঞ্জে জরুরি কোল্ড চেইন ইনসুলিন ও ভ্যাকসিন',
            'ফার্মাসিস্ট পরামর্শ অনুযায়ী প্রেসক্রিপশন গাইডলাইন',
            'হোম ডেলিভারি সুবিধা (পৌরসভা এলাকা)'
        ],
        visitingFee: 5,
        chamberTime: 'সকাল ৭:৩০ - রাত ১১:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ স্টেশন রোড, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জ এলাকার সাধারণ ও জটিল রোগীদের জীবন রক্ষাকারী ড্রাগ পয়েন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1009',
        name: 'চিরিরবন্দর জনতা ফার্মেসী & ড্রাগ হাউস',
        degrees: 'ড্রাগ লাইসেন্স রেজিস্টার্ড',
        hospitalAffiliation: 'চিরিরবন্দর ফার্মাসিউটিক্যাল পয়েন্ট',
        phone: '01761-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
        experienceYears: 8,
        specialties: [
            'রাণীরবন্দর বাজারে প্রেসক্রিপশন মোতাবেক সকল ড্রাগস',
            'স্যালাইন ও শিশু খাবার স্যাশে স্টোরেজ',
            'জরুরি স্যালাইন পুশ সুবিধা'
        ],
        visitingFee: 4,
        chamberTime: 'সকাল ৮:০০ - রাত ১০:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে সাধারণ রোগীদের জন্য বিশ্বস্ত অ্যালোপ্যাথিক মেডিসিন শপ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1010',
        name: 'ঘোড়াঘাট ডিজিটাল ফার্মা & হারবাল ঔষধালয়',
        degrees: 'গভর্নমেন্ট ড্রাগ এন্ড লাইসেন্স সার্টিফাইড',
        hospitalAffiliation: 'ঘোড়াঘাট ফার্মা সোসাইটি',
        phone: '01851-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1631549912265-d05051a62d1d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হোমিওপ্যাথিক & আয়ুর্বেদিক ঔষধালয়',
        experienceYears: 10,
        specialties: [
            'বিশুদ্ধ ভেষজ, আয়ুর্বেদিক ও ইউনানী স্বাস্থ্যকর ঔষধ',
            'হোমিওপ্যাথিক কম্বিনেশন ও ক্রনিক ব্যথানাশক তেল',
            'অ্যালোপ্যাথিক জরুরি টেবলেট স্টোর'
        ],
        visitingFee: 5,
        chamberTime: 'সকাল ৮:৩০ - রাত ৯:৩০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট হাইওয়ে মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অ্যালোপ্যাথিক, ইউনানী ও হারবাল সুস্থতার ওষুধ প্রাপ্তির ঠিকানা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'phr_1011',
        name: 'কাহারোল কান্তনগর মেডিসিন পয়েন্ট',
        degrees: 'ড্রাগ পারমিট হোল্ডার',
        hospitalAffiliation: 'কাহারোল কেমিস্ট ক্লাব',
        phone: '01941-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80',
        serviceType: 'অ্যালোপ্যাথিক & প্রেসক্রিপশন মেডিসিন শপ',
        experienceYears: 7,
        specialties: [
            'কাহারোলে ১ শতভাগ অরিজিনাল কোয়ালিটি ঔষধ',
            'জ্বর, কাশি ও আমাশয়ের নিয়মিত সিরাপ স্টোর',
            'প্রেশার চেকআপ ব্যবস্থা'
        ],
        visitingFee: 3,
        chamberTime: 'সকাল ৮:০০ - রাত ১০:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে এলাকাবাসীর স্বাস্থ্য রক্ষায় সাশ্রয়ী মূল্যে সঠিক ঔষধ শপ।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function PharmacyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_PHARMACY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ফার্মেসী সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchPharmacyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/pharmacy?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_PHARMACY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_PHARMACY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPharmacyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/pharmacy`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setToastMessage('আপনার ফার্মেসী আবেদন সফলভাবে জমা হয়েছে! অনুমোদনের পর প্রদর্শিত হবে।');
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
        const matchesCategory = selectedCategory === 'সকল ফার্মেসী সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-emerald-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-emerald-700">
                    <FiCheckCircle className="w-4 h-4 text-emerald-300" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-emerald-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>নতুন ফার্মেসী যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiShoppingBag className="w-4 h-4 text-emerald-300" />
                        <span>দিনাজপুর জেলা ফার্মেসী, কোল্ড চেইন ইনসুলিন & ঔষধ খাবার ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ফার্মেসী ও ঔষধ সেবা (Pharmacy & Medicine Store) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-emerald-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        জরুরি প্রেসক্রিপশন মেডিসিন হোম ডেলিভারি, ২৪/৭ মডেল ফার্মেসী, কোল্ড চেইন ইনসুলিন ও ভ্যাকসিন এবং সার্জিক্যাল সামগ্রী শপের তালিকা ও সরাসরি মোবাইল নম্বর।
                    </p>

                    {/* Search & Filter Controls */}
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl mx-auto">
                        <div className="sm:col-span-7 relative">
                            <FiSearch className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="ফার্মেসীর নাম, লাইসেন্স, এলাকা বা ঔষধের ধরন দিয়ে খুঁজুন..."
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
                        {PHARMACY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-emerald-950 text-white shadow-md'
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
                        <span>উপলব্ধ নিবন্ধিত ফার্মেসী ও ড্রাগ স্টোর</span>
                        <span className="bg-emerald-100 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} টি
                        </span>
                    </h2>
                </div>

                {/* Grid of Pharmacy Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-emerald-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ফার্মেসীসমূহের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ফার্মেসী পাওয়া যায়নি</h3>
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
                                            src={doc.photo || 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-900 text-[10px] font-black border border-emerald-100">
                                                    {doc.chamberTime || '২৪/৭ সার্ভিস'}
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-emerald-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-emerald-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-emerald-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-emerald-50 text-emerald-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Discount / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiPercent className="text-emerald-700 w-3.5 h-3.5" />
                                            <span>ডিসকাউন্ট অফার:</span>
                                        </span>
                                        <span className="font-extrabold text-emerald-950 bg-emerald-50 px-2.5 py-1 rounded-xl">
                                            {doc.visitingFee ? `${doc.visitingFee}% ছাড়` : 'ন্যায্য মূল্য'}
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
                                    >
                                        <FiPhone className="w-3.5 h-3.5" />
                                        <span>অর্ডার করুন</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <PharmacyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <PharmacyDetailModal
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
