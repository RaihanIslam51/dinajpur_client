'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import NephrologyFormModal from '../../../src/features/nephrology/components/NephrologyFormModal';
import NephrologyDetailModal from '../../../src/features/nephrology/components/NephrologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const NEPHROLOGY_CATEGORIES = [
    'সকল কিডনি সেবা',
    'কিডনি রোগ বিশেষজ্ঞ & নেফ্রোলজিস্ট',
    'ডায়ালাইসিস সেন্টার & কিডনি ডায়ালাইসিস ইউনিট',
    'কিডনি ফেলিউর (CKD & Acute Kidney Failure) কেয়ার',
    'কিডনি ইনফেকশন & ক্রিয়েটিনিন নিয়ন্ত্রণ কনসালটেন্ট',
    'কিডনি ট্রান্সপ্লান্ট & প্রাক-অস্ত্রোপচার গাইডলাইন'
];

const FALLBACK_NEPHROLOGY_DATA = [
    {
        id: 'nep_1001',
        name: 'ডাঃ প্রফেসর মোঃ শরিফুল ইসলাম (কিডনি রোগ বিশেষজ্ঞ)',
        degrees: 'MBBS, MD (Nephrology - BSMMU), FCPS (Medicine), Fellow (Kidney Dialysis - India)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (নেফ্রোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01714-223344',
        alternatePhone: '01820-556677',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি রোগ বিশেষজ্ঞ & নেফ্রোলজিস্ট',
        experienceYears: 21,
        specialties: [
            'ক্রনিক কিডনি ডিজিজ (CKD) ও রক্তে ক্রিয়েটিনিন নিয়ন্ত্রণ',
            'ডায়াবেটিক নেফ্রোপ্যাথি ও উচ্চ রক্তচাপজনিত কিডনি রোগ নিরাময়',
            'প্রস্রাবে অ্যালবামিন বা প্রোটিন ক্ষয় কমানোর বিশেষায়িত গাইডলাইন'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর নেফ্রোলজি & ডায়ালিসিস সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২১ বছরের অভিজ্ঞ প্রখ্যাত কিডনি রোগ specialist চিকিৎসক। ক্রিয়েটিনিন কমানো, প্রোটিন ক্ষয় ও ডায়ালাইসিস বিলম্বিত করার আধুনিক চিকিৎসা।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'nep_1002',
        name: 'দিনাজপুর সেন্ট্রাল কিডনি ডায়ালাইসিস & কেয়ার সেন্টার',
        degrees: '২৪/৭ অটোমেটেড কিডনি ডায়ালাইসিস ও এভি ফিস্টুলা (AV Fistula) ল্যাব',
        hospitalAffiliation: 'দিনাজপুর কিডনি ফাউন্ডেশন ট্রাস্ট',
        phone: '01738-112233',
        alternatePhone: '01917-889900',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়ালাইসিস সেন্টার & কিডনি ডায়ালাইসিস ইউনিট',
        experienceYears: 17,
        specialties: [
            '২৪ ঘণ্টা হেপাটাইটিস বি/সি মুক্ত আলাদা ডায়ালাইসিস মেশিন',
            'এভি ফিস্টুলা (AV Fistula) সার্জারি ও ক্যাথিটার যত্ন',
            'জরুরি কিডনি ফেলিউর আইসিইউ ডায়ালাইসিস সাপোর্টিং'
        ],
        visitingFee: 700,
        chamberTime: '২৪ ঘণ্টা ডায়ালাইসিস ও চেম্বার সকাল ৯:০০ - রাত ৯:০০',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, কিডনি টাওয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'দিনাজপুরে বিশ্বমানের হাই-জেনিক ডায়ালাইসিস ইউনিট, অনলাইন হেমোডায়াফিলট্রেশন ও সাশ্রয়ী মূল্যে কিডনি কেয়ার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1003',
        name: 'ডাঃ রেজওয়ানা খন্দকার (নেফ্রোলজিস্ট)',
        degrees: 'MBBS, MD (Nephrology)',
        hospitalAffiliation: 'কনসালটেন্ট (কিডনি বিভাগ), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01830-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি ফেলিউর (CKD & Acute Kidney Failure) কেয়ার',
        experienceYears: 13,
        specialties: [
            'হঠাৎ কিডনি অকেজো (Acute Kidney Injury) নিরাময়',
            'পা ও মুখ ফুলে যাওয়া এবং শরীরে পানি জমে থাকা চিকিৎসা',
            'কিডনি বায়োপসি (Kidney Biopsy) রিপোর্ট পর্যালোচনা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, নেফ্রো কেয়ার চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'কিডনির কর্মক্ষমতা ধরে রাখা ও কিডনি ফেলিউর রোগীদের ডায়েট ও ওষুধের সুনির্দিষ্ট ব্যবস্থাপক।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1004',
        name: 'বীরগঞ্জ কিডনি & ডায়ালাইসিস পয়েন্ট',
        degrees: 'কিডনি রোগ প্রাথমিক ডায়াগনোসিস ও ডায়ালাইসিস সেন্টার',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল নেফ্রো ডায়াগনস্টিক',
        phone: '01750-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়ালাইসিস সেন্টার & কিডনি ডায়ালাইসিস ইউনিট',
        experienceYears: 11,
        specialties: [
            'বীরগঞ্জ উপজেলায় হেমোডায়ালিসিস মেশিন সুবিধা',
            'রক্তে ইউরিয়া, ক্রিয়েটিনিন ও ইলেক্ট্রোলাইট পরীক্ষা',
            'কিডনি রোগীর ডায়েট চার্ট পরামর্শ'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, স্টেশন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে কম খরচে নিয়মিত কিডনি রোগীদের ডায়ালাইসিস ও নেফ্রোলজি চিকিৎসকের পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1005',
        name: 'পার্বতীপুর নেফ্রোলজি & কিডনি কেয়ার চেম্বার',
        degrees: 'MBBS, D-CARD, PGT (Nephrology)',
        hospitalAffiliation: 'সিনিয়র নেফ্রো কনসালটেন্ট, পার্বতীপুর জংশন হাসপাতাল',
        phone: '01930-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি ইনফেকশন & ক্রিয়েটিনিন নিয়ন্ত্রণ কনসালটেন্ট',
        experienceYears: 14,
        specialties: [
            'বারবার প্রস্রাবে ইনফেকশন ও কিডনি প্রদাহ নিরাময়',
            'উচ্চ রক্তচাপ নিয়ন্ত্রণে রেখে কিডনি সুরক্ষা',
            'গ্লোমেরুলোনেফ্রাইটিস (Glomerulonephritis) কমানো'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, নেফ্রো কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে কিডনি সুরক্ষায় অভিজ্ঞ চিকিৎসকের পরামর্শ ও নিয়মিত চেকআপ সেবা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1006',
        name: 'ফুলবাড়ী কিডনি হেলথ সেন্টার',
        degrees: 'MBBS, MD (Nephrology Course)',
        hospitalAffiliation: 'কনসালটেন্ট (নেফ্রোলজি), ফুলবাড়ী জেনারেল ডায়াগনস্টিক',
        phone: '01761-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি রোগ বিশেষজ্ঞ & নেফ্রোলজিস্ট',
        experienceYears: 10,
        specialties: [
            'কিডনি পাথরের কারণে ইউরিয়া বৃদ্ধি নিয়ন্ত্রণ',
            'প্রস্রাব কম হওয়া বা প্রস্রাবে ফেনা হওয়ার সমাধান',
            'কিডনি রোগীদের পটাশিয়াম ও সোডিয়াম ভারসাম্য'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, নেফ্রো ক্লিনিক, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে সাশ্রয়ী মূল্যে কিডনি ডায়াগনোসিস ও প্রাথমিক থেকে জটিল কিডনি রোগীর চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1007',
        name: 'নবাবগঞ্জ নেফ্রো & ইউরিনারি Point',
        degrees: 'কিডনি রোগ প্রাথমিক পর্যবেক্ষণ কেন্দ্র',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01842-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি ইনফেকশন & ক্রিয়েটিনিন নিয়ন্ত্রণ কনসালটেন্ট',
        experienceYears: 8,
        specialties: [
            'সিরাম ক্রিয়েটিনিন ও ইউরিন ইএফআর টেস্ট পরামর্শ',
            'কিডনি সুস্থতায় দৈনিক পানি পান গাইড',
            'ব্যথানাশক ওষুধের পার্শ্বপ্রতিক্রিয়া মুক্ত রাখা'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কিডনি সংক্রান্ত রোগী সনাক্তকরণ ও প্রয়োজনীয় প্রাথমিক স্বাস্থ্যসেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ কিডনি কেয়ার ক্লিনিক',
        degrees: 'MBBS, D-Neph',
        hospitalAffiliation: 'সিনিয়র নেফ্রোলজি কনসালটেন্ট, সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01952-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি রোগ বিশেষজ্ঞ & নেফ্রোলজিস্ট',
        experienceYears: 13,
        specialties: [
            'বয়স্ক কিডনি রোগীদের ডায়েট ও ফুড ক্যালকুলেশন',
            'হেমোডায়ালিসিস ডায়েট চার্ট',
            'ডায়াবেটিস নিয়ন্ত্রণে রেখে কিডনি ড্যামেজ রোধ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে কিডনি রোগের আধুনিক ওষুধ ও নিয়মিত পর্যবেক্ষণ চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1009',
        name: 'চিরিরবন্দর কিডনি ফার্স্ট এইড পয়েন্ট',
        degrees: 'কিডনি সচেতনতা ও পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর হেলথ সেন্টার',
        phone: '01772-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি ইনফেকশন & ক্রিয়েটিনিন নিয়ন্ত্রণ কনসালটেন্ট',
        experienceYears: 7,
        specialties: [
            'কোমরের ডান/বাম পাশে কিডনি পয়েন্ট ব্যথার চেকআপ',
            'কিডনি পরীক্ষা (Urine R/M/E, Serum Creatinine)',
            'প্রস্রাবে রক্ত বা অ্যালবুমিন যাওয়ার ফার্স্ট এইড'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে সাশ্রয়ী খরচে কিডনি রোগ প্রাথমিক সনাক্তকরণ ও চিকিৎসা সুবিধা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1010',
        name: 'ঘোড়াঘাট নেফ্রোলজি & কিডনি ডায়ালাইসিস সেন্টার',
        degrees: 'MBBS, PGT (Nephrology)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড নেফ্রো কেয়ার',
        phone: '01862-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডায়ালাইসিস সেন্টার & কিডনি ডায়ালাইসিস ইউনিট',
        experienceYears: 9,
        specialties: [
            'নিয়মিত কিডনি ডায়ালাইসিস সেশন',
            'ডায়ালাইসিস পরবর্তী দুর্বলতা ও এনিমিয়া সমাধান',
            'ব্লাড ট্রান্সফিউশন ব্যবস্থাপনা'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ চিকিৎসক দ্বারা কিডনি ডায়ালাইসিস ও ওষুধ পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'nep_1011',
        name: 'কাহারোল কান্তনগর নেফ্রো সেবা চেম্বার',
        degrees: 'কিডনি পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01953-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিডনি ইনফেকশন & ক্রিয়েটিনিন নিয়ন্ত্রণ কনসালটেন্ট',
        experienceYears: 6,
        specialties: [
            'উচ্চ রক্তচাপ রোগীদের কিডনি সুরক্ষায় চেকআপ',
            'লবণ ও পানি গ্রহণের সঠিক পরিমাপ শিক্ষা',
            'জরুরি রেফারেন্স সহায়তা'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও প্রান্তিক কিডনি রোগীদের জন্য নির্ভরযোগ্য সেবা স্থান।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function NephrologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_NEPHROLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল কিডনি সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchNephrologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/nephrology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_NEPHROLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_NEPHROLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNephrologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/nephrology`, {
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
        const matchesCategory = selectedCategory === 'সকল কিডনি সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-slate-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-700">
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
                        className="inline-flex items-center space-x-2 bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>কিডনি বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-slate-950 via-cyan-950 to-blue-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-cyan-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল কিডনি রোগ (Nephrology) & ডায়ালাইসিস ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        কিডনি রোগ বিশেষজ্ঞ (Nephrologist) & ডায়ালাইসিস ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-cyan-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        রক্তে ক্রিয়েটিনিন নিয়ন্ত্রণ, ক্রনিক কিডনি ডিজিজ (CKD), প্রোটিন ইউরিয়া, হেপাটাইটিস ফ্রি ডায়ালাইসিস ইউনিট ও নেফ্রোলজিস্টদের চেম্বার সময়সূচী এবং সরাসরি সিরিয়াল নম্বর।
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
                        {NEPHROLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-slate-950 text-white shadow-md'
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
                        <span>উপলব্ধ কিডনি রোগ বিশেষজ্ঞ ও ডায়ালাইসিস সেন্টার</span>
                        <span className="bg-cyan-100 text-cyan-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Nephrology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-cyan-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">কিডনি বিশেষজ্ঞদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো কিডনি বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-cyan-950 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <NephrologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <NephrologyDetailModal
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
