'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import UrologyFormModal from '../../../src/features/urology/components/UrologyFormModal';
import UrologyDetailModal from '../../../src/features/urology/components/UrologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const UROLOGY_CATEGORIES = [
    'সকল ইউরোলজি সেবা',
    'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
    'বিশেষায়িত ইউরোলজি & ডায়ালাইসিস সেন্টার',
    'মহিলা & শিশু ইউরোলজি বিশেষজ্ঞ',
    'কিডনি পাথর (Laser Endourology) & প্রোস্টেট ক্লিনিক'
];

const FALLBACK_UROLOGY_DATA = [
    {
        id: 'uro_1001',
        name: 'ডাঃ প্রফেসর মোঃ শফিকুল আলম (ইউরো সার্জন)',
        degrees: 'MBBS, MS (Urology - DU), FCPS (Surgery), Fellow (Laser Endourology)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (ইউরোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01714-334455',
        alternatePhone: '01820-667788',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 20,
        specialties: [
            'লেজার দ্বারা কিডনি ও মূত্রনালীর পাথর গলানো (RIRP / URS / PCNL)',
            'প্রোস্টেট গ্রন্থি বৃদ্ধি (BPH) বিনা কাটাকাটিতে TURP অপারেশন',
            'মূত্রথলি ও কিডনি ক্যানসার স্ক্রিনিং ও সার্জারি'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর ইউরো-লেজার অ্যান্ড কিডনি কেয়ার সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২০ বছরের অভিজ্ঞ প্রখ্যাত ইউরোলজিস্ট ও কিডনি-মূত্রনালী লেজার সার্জন ডাক্তার।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'uro_1002',
        name: 'দিনাজপুর ইউরোলজি & ডায়ালাইসিস ডায়াগনস্টিক সেন্টার',
        degrees: 'বিশেষায়িত ইউরো-ডায়নামিকস, আল্ট্রাসাউন্ড ও কিডনি ডায়ালাইসিস ল্যাব',
        hospitalAffiliation: 'দিনাজপুর সেন্ট্রাল ইউরোলজি অ্যান্ড নেফ্রোলজি হাসপাতাল',
        phone: '01738-990011',
        alternatePhone: '01917-445566',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বিশেষায়িত ইউরোলজি & ডায়ালাইসিস সেন্টার',
        experienceYears: 17,
        specialties: [
            'কম্পিউটারাইজড ইউরোফ্লোমেট্রি (Uroflowmetry) প্রস্রাবের গতি পরীক্ষা',
            'আধুনিক ২৪/৭ জরুরি কিডনি ডায়ালাইসিস ও এভি ফিস্টুলা (AV Fistula)',
            'মূত্রথলির পাথর ভাঙার ব্যথমুক্ত শকওয়েভ লিথোট্রিপসি (ESWL)'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৮:৩০ - দুপুর ২:০০ ও বিকাল ৪:৩০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, ইউরো টাওয়ার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: 'প্রস্রাবের ধীর গতি, কিডনি পাথর, ডায়ালাইসিস ও ইউরোলজি অস্ত্রোপচারের সর্বাধুনিক সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1003',
        name: 'ডাঃ রেজওয়ানা বেগম (মহিলা ও শিশু ইউরোলজি বিশেষজ্ঞ)',
        degrees: 'MBBS, MS (Urology - BSMMU)',
        hospitalAffiliation: 'কনসালটেন্ট (ইউরোলজি), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01830-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মহিলা & শিশু ইউরোলজি বিশেষজ্ঞ',
        experienceYears: 12,
        specialties: [
            'মহিলাদের হাঁচি-কাশিতে প্রস্রাব ঝরা (Stress Urinary Incontinence) স্থায়ী চিকিৎসা',
            'শিশুদের জন্মগত হাইপোস্পেডিয়াস (Hypospadias) ও অণ্ডকোষ নেমে না আসা',
            'বারবার প্রস্রাবে ইনফেকশন (Recurrent UTI) ও জ্বালাপোড়া নিরাময়'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, চিলড্রেন & উইমেন ইউরো চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মহিলা ও শিশুদের কিডনি, প্রস্রাবের ধরণ ও ইউরোলজিক্যাল সমস্যার অভিজ্ঞ কনসালটেন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1004',
        name: 'বীরগঞ্জ ইউরো কেয়ার & স্টোন পয়েন্ট',
        degrees: 'ইউরোলজি ও কিডনি পাথর চিকিৎসা চেম্বার',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল ইউরো অ্যান্ড কিডনি ডায়াগনস্টিক',
        phone: '01750-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 11,
        specialties: [
            'প্রস্রাবে রক্ত পড়া (Hematuria) ও কোমরে ব্যথার কিডনি পাথর পরীক্ষা',
            'প্রোস্টেট ব্যথার ওষুধ ও প্রস্রাব ক্লিয়ার ড্রপ',
            'জরুরি ক্যাথিটার পরা ও ওয়াশ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন ডক্টরস ল্যাব, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে অভিজ্ঞ ইউরো সার্জন দ্বারা কিডনি পাথর ও প্রস্রাবের জটিলতার নিয়মিত সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1005',
        name: 'পার্বতীপুর ইউরো-কিডনি কেয়ার চেম্বার',
        degrees: 'MBBS, PGT (Urology), FCPS (Surgery Part-II)',
        hospitalAffiliation: 'সিনিয়র মেডিকেল অফিসার (সার্জারি ও ইউরোলজি), পার্বতীপুর জংশন হাসপাতাল',
        phone: '01930-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 14,
        specialties: [
            'কিডনি ও মূত্রথলিতে পাথর অপসারণ লেজার অস্ত্রোপচার',
            'পুরুষ যৌন দুর্বলতা ও এন্ড্রোলজি (Andrology) গোপন রোগ চিকিৎসা',
            'প্রস্রাব আটকে যাওয়া (Urinary Retention) ফার্স্ট এইড'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, ইউরো স্পেশালিস্ট কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে কিডনি পাথর ও পুরুষদের ইউরোলজিক্যাল রোগের আধুনিক চিকিৎসাসেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1006',
        name: 'ফুলবাড়ী সানরাইজ ইউরোলজি চেম্বার',
        degrees: 'MBBS, MS (Urology Course)',
        hospitalAffiliation: 'কনসালটেন্ট (ইউরোলজি), ফুলবাড়ী জেনারেল ডায়াগনস্টিক',
        phone: '01761-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 10,
        specialties: [
            'প্রস্রাবের ফোটা ফোটা পড়া ও ধীর গতি সমাধান',
            'কিডনি সিস্ট (Kidney Cyst) ও অণ্ডকোষের হাইড্রোসিল (Hydrocele) অপারেশন',
            'ইউরিন কালচার (Urine C/S) রিপোর্ট পর্যালোচনা'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, ইউরো হেলথ ক্লিনিক, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে প্রস্রাবের ব্যথা ও কিডনি রোগীদের নির্ভরযোগ্য চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1007',
        name: 'নবাবগঞ্জ ইউরো & ইউরিনারি কেয়ার Point',
        degrees: 'ইউরোলজি প্রাথমিক চিকিৎসা চেম্বার',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01842-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 8,
        specialties: [
            'প্রস্রাব হলুদ বা ঘোলা হওয়া ড্রপ ও এন্টিবায়োটিক',
            'কোমরের কিডনি পয়েন্টে ব্যথার আল্ট্রাসাউন্ড টিপস',
            'ক্যাথেটার চেঞ্জিং'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে কিডনি ও প্রস্রাব সংক্রান্ত সাধারণ রোগীদের ফার্স্ট এইড ও পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ ইউরোলজি ক্লিনিক',
        degrees: 'MBBS, D-Uro',
        hospitalAffiliation: 'সিনিয়র স্পেশালিস্ট (ইউরোলজি), সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01952-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 13,
        specialties: [
            'বয়স্ক রোগীদের প্রোস্টেট সাইজ পরীক্ষা ও ওষুধ',
            'কিডনি পাথরের সাইজ অনুযায়ী ঘরোয়া ও লেজার গাইডলাইন',
            'ইউরেথ্রাল স্ট্রিকচার (Urethral Stricture) ডাইলেশন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে ইউরোলজি বিশেষজ্ঞ ডাক্তার দ্বারা প্রস্রাব বন্ধ ও কিডনি পাথরের আধুনিক যত্ন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1009',
        name: 'চিরিরবন্দর ইউরো ফার্স্ট এইড পয়েন্ট',
        degrees: 'ইউরোলজি ও কিডনি পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর হেলথ সেন্টার',
        phone: '01772-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 7,
        specialties: [
            'ইউরিন ইনফেকশন দ্রুত কমানোর ড্রপস',
            'প্রস্রাব নিয়মিত রাখার পানি পানের ডায়েট চার্ট',
            'কিডনি সুস্থতার প্রয়োজনীয় টেস্ট পরামর্শ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে সাশ্রয়ী খরচে সাধারণ রোগীদের কিডনি ও মূত্রনালীর প্রাথমিক সমাধান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1010',
        name: 'ঘোড়াঘাট ইউরোলজি & স্টোন সেন্টার',
        degrees: 'MBBS, PGT (Urology)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড ইউরো কেয়ার',
        phone: '01862-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'কিডনি পাথর ও মূত্রথলির ক্যালকুলাস নিরাময়',
            'বারবার প্রস্রাবের বেগ লাগার থেরাপি',
            'হাইড্রোসিল ও হার্নিয়া পরীক্ষা'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ চিকিৎসক দ্বারা কিডনি পাথর ও প্রোস্টেটের প্রয়োজনীয় চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'uro_1011',
        name: 'কাহারোল কান্তনগর ইউরো সেবা চেম্বার',
        degrees: 'ইউরোলজি প্রাথমিক চিকিৎসা কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01953-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ইউরোলজি সার্জন & কিডনি মূত্ররোগ বিশেষজ্ঞ',
        experienceYears: 6,
        specialties: [
            'প্রস্রাব জ্বালাপোড়ায় অতিরিক্ত পানি ও জুস ডায়েট টিপস',
            'কিডনি সুরক্ষায় ব্যথানাশক ঔষধের সঠিক ব্যবহার',
            'ক্যাথেটার হ্যান্ডলিং পরামর্শ'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ রোগীদের জন্য সাশ্রয়ী ইউরোলজি ও মূত্ররোগ সেবা চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function UrologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_UROLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ইউরোলজি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchUrologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/urology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_UROLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_UROLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUrologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/urology`, {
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
        const matchesCategory = selectedCategory === 'সকল ইউরোলজি সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-cyan-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-700">
                    <FiCheckCircle className="w-4 h-4 text-cyan-400" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-cyan-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-cyan-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>ইউরোলজি বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-cyan-950 via-blue-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল ইউরোলজি & কিডনি-মূত্ররোগ ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        ইউরোলজি সার্জন & কিডনি মূত্ররোগ (Urology Specialist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        লেজার কিডনি পাথর অপসারণ (PCNL/URS), প্রোস্টেট গ্রন্থি বৃদ্ধি (TURP), অডিওলজি ডায়ালিসিস ও কিডনি ইউরোলজি বিশেষজ্ঞ ডাক্তারদের চেম্বার সময়সূচী ও সরাসরি সিরিয়াল নম্বর।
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
                        {UROLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-cyan-950 text-white shadow-md'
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
                        <span>উপলব্ধ ইউরোলজি ও মূত্ররোগ বিশেষজ্ঞ</span>
                        <span className="bg-cyan-100 text-cyan-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Urology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">ইউরোলজি চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো ইউরোলজি বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-cyan-50 text-cyan-900 text-[10px] font-black border border-cyan-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-cyan-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-cyan-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-cyan-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-cyan-50 text-cyan-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-cyan-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-cyan-950 bg-cyan-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-cyan-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <UrologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <UrologyDetailModal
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
