'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import NeurologyFormModal from '../../../src/features/neurology/components/NeurologyFormModal';
import NeurologyDetailModal from '../../../src/features/neurology/components/NeurologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const NEUROLOGY_CATEGORIES = [
    'সকল স্নায়ুরোগ সেবা',
    'নিউরোলজি & স্নায়ুরোগ বিশেষজ্ঞ',
    'নিউরোসার্জারি (Brain & Spine Surgeon) বিশেষজ্ঞ',
    'স্ট্রোক (Stroke) & ব্রেইন প্যারালাইসিস পুনর্বাসন',
    'মৃগীরোগ (Epilepsy) & মাথাব্যথা (Migraine) ক্লিনিক',
    'ডিজিটাল ইইজি (EEG) & নার্ভ কন্ডাকশন (NCV) ল্যাব'
];

const FALLBACK_NEUROLOGY_DATA = [
    {
        id: 'neu_1001',
        name: 'ডাঃ প্রফেসর মোঃ তৌহিদুল ইসলাম (নিউরোলজি বিশেষজ্ঞ)',
        degrees: 'MBBS, MD (Neurology - BSMMU), FCPS (Medicine), Fellow (Interventional Neurology)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (নিউরোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01715-334455',
        alternatePhone: '01818-667788',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোলজি & স্নায়ুরোগ বিশেষজ্ঞ',
        experienceYears: 22,
        specialties: [
            'স্ট্রোক, মেধা হ্রাস ও ব্রেইন প্যারালাইসিস স্থায়ী পুনর্বাসন',
            'মাইগ্রেন, ক্রনিক মাথাব্যথা ও মাথা ঘোরা (Vertigo) চিকিৎসা',
            'মৃগীরোগ (Epilepsy) ও খিঁচুনি রোগীদের আধুনিক নিউরো কেয়ার'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর নিউরো & স্পাইন কেয়ার সেন্টার (৩য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২২ বছরের অভিজ্ঞ সিনিয়র স্নায়ুরোগ ও নিউরোলজি বিশেষজ্ঞ চিকিৎসক। ব্রেইন ও নার্ভের জটিল রোগীদের আন্তর্জাতিক মানের চিকিৎসাসেবা।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'neu_1002',
        name: 'দিনাজপুর সেন্ট্রাল নিউরোসাইন্স & ইইজি (EEG) সেন্টার',
        degrees: 'ডিজিটাল কম্পিউটারাইজড ইইজি, এনসিভি (NCV) & ব্রেইন ম্যাপিং ল্যাব',
        hospitalAffiliation: 'দিনাজপুর ব্রেইন & স্পাইন ইন্সটিটিউট',
        phone: '01739-223344',
        alternatePhone: '01919-990011',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ডিজিটাল ইইজি (EEG) & নার্ভ কন্ডাকশন (NCV) ল্যাব',
        experienceYears: 16,
        specialties: [
            '২৪ ঘণ্টা ব্রেইন ওয়েভ ট্র্যাকিং ইইজি (Digital EEG)',
            'হাত-পা ঝিঁঝিঁ করা ও অসাড়তায় নার্ভ কন্ডাকশন ভেলোসিটি (NCV)',
            'ইএমজি (EMG) ও নার্ভ স্ট্রাকচারাল পরীক্ষা'
        ],
        visitingFee: 700,
        chamberTime: 'সকাল ৮:৩০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, নিউরো টাওয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'স্নায়ুরোগের নিখুঁত ইইজি ও এনসিভি ডায়াগনস্টিক পরীক্ষার দিনাজপুর জেলার সর্বাধুনিক কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1003',
        name: 'ডাঃ মোসাঃ রোকসানা আকতার (নিউরোসার্জন)',
        degrees: 'MBBS, MS (Neuro-Surgery - BSMMU)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (নিউরোসার্জারি), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01831-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোসার্জারি (Brain & Spine Surgeon) বিশেষজ্ঞ',
        experienceYears: 14,
        specialties: [
            'মেরুদণ্ডে ব্যথার মাইক্রো-ডিস্কেক্টমি ও স্পাইন সার্জারি',
            'ব্রেইন টিউমার ও মাথায় আঘাতপ্রাপ্ত (Head Injury) জরুরি অস্ত্রোপচার',
            'হাইড্রোসেফালাস (Hydrocephalus) শান্ট সার্জারি'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, ব্রেইন & স্পাইন চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'মেরুদণ্ডের ডিস্ক প্রোল্যাপ্স (PLID) ও ব্রেইন সার্জারির অভিজ্ঞ নারী নিউরোসার্জন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1004',
        name: 'বীরগঞ্জ নিউরো ফার্স্ট এইড & স্ট্রোক কেয়ার',
        degrees: 'স্নায়ুরোগ ও স্ট্রোক প্রাথমিক চিকিৎসা সেন্টার',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল নিউরো ডায়াগনস্টিক',
        phone: '01751-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্ট্রোক (Stroke) & ব্রেইন প্যারালাইসিস পুনর্বাসন',
        experienceYears: 11,
        specialties: [
            'স্ট্রোক পরবর্তী মুখ বেঁকে যাওয়া ও পক্ষাঘাতের চিকিৎসা',
            'ব্রেইন কেয়ার ইসিজি ও ব্লাড প্রেসার সাপোর্ট',
            'প্যারালাইসিস রিকভারি থেরাপি গাইড'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, মেইন রোড, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে দ্রুততম সময়ে স্ট্রোকের প্রাথমিক ওষুধ ও নিউরোলজিস্টের নিয়মিত পরামর্শ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1005',
        name: 'পার্বতীপুর স্পাইন & নিউরো কেয়ার চেম্বার',
        degrees: 'MBBS, D-CARD, PGT (Neurology)',
        hospitalAffiliation: 'সিনিয়র নিউরো কনসালটেন্ট, পার্বতীপুর জংশন হাসপাতাল',
        phone: '01931-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মৃগীরোগ (Epilepsy) & মাথাব্যথা (Migraine) ক্লিনিক',
        experienceYears: 13,
        specialties: [
            'মাইগ্রেন ও ঘাড়ের স্নায়ুর ব্যথার দীর্ঘস্থায়ী সমাধান',
            'হাতে-পায়ে কামড়ানো ও জ্বালাপোড়া করার নার্ভ থেরাপি',
            'পারকিনসন্স (Parkinson\'s) রোগ ও হাত কাঁপা চিকিৎসা'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, স্পাইন কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে নিউরোলজিক্যাল জটিলতায় ভোগা রোগীদের নির্ভুল পরামর্শ ও সুচিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1006',
        name: 'ফুলবাড়ী সানরাইজ নিউরোলজি চেম্বার',
        degrees: 'MBBS, MD (Neurology Course)',
        hospitalAffiliation: 'কনসালটেন্ট (নিউরোলজি), ফুলবাড়ী জেনারেল ক্লিনিক',
        phone: '01762-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোলজি & স্নায়ুরোগ বিশেষজ্ঞ',
        experienceYears: 10,
        specialties: [
            'হঠাৎ মাথা চক্কর দেওয়া ও চোখে অন্ধকার দেখা সমাধান',
            'ঘুম না হওয়া (Insomnia) ও মানসিক অস্থিরতা যত্ন',
            'স্নায়ুর ইনজেকশন ও নার্ভ ড্রপস'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, নিউরো স্পেশালিস্ট পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে সাধারণ ও জটিল স্নায়ুরোগীদের নির্ভরযোগ্য আধুনিক চিকিৎসা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1007',
        name: 'নবাবগঞ্জ নিউরো & নার্ভ কেয়ার Point',
        degrees: 'স্নায়ুরোগ প্রাথমিক পর্যবেক্ষণ কেন্দ্র',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01843-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মৃগীরোগ (Epilepsy) & মাথাব্যথা (Migraine) ক্লিনিক',
        experienceYears: 8,
        specialties: [
            'মাথাব্যথা কমানোর ঘরোয়া ও মেডিকেল টিপস',
            'খিঁচুনি হলে করণীয় সতর্কতা গাইড',
            'স্নায়ু সচল রাখার ডায়েট চার্ট'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে কম খরচে স্নায়ু রোগ ও মাথাব্যথার প্রাথমিক রোগী ব্যবস্থাপনা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ নিউরো সেবা কেন্দ্র',
        degrees: 'MBBS, D-Neuro',
        hospitalAffiliation: 'সিনিয়র নিউরোলজি কনসালটেন্ট, সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01953-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোলজি & স্নায়ুরোগ বিশেষজ্ঞ',
        experienceYears: 12,
        specialties: [
            'বয়স্কদের ভুলে যাওয়া (Dementia/Alzheimer\'s) রোগ পরিচর্যা',
            'শিরদাঁড়া ও কোমরে রগ টানের চিকিৎসা',
            'প্যারালাইসিস রোগীদের পুনর্বাসন পরামর্শ'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে প্রখ্যাত নিউরোলজিস্ট দ্বারা রগ ও স্নায়ু সমস্যার সঠিক সমাধান।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1009',
        name: 'চিরিরবন্দর নিউরো ফার্স্ট এইড পয়েন্ট',
        degrees: 'স্নায়ুরোগ পরামর্শ ও ইইজি সহায়িকা',
        hospitalAffiliation: 'চিরিরবন্দর হেলথ সেন্টার',
        phone: '01773-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্ট্রোক (Stroke) & ব্রেইন প্যারালাইসিস পুনর্বাসন',
        experienceYears: 7,
        specialties: [
            'স্ট্রোক লক্ষণ দেখা মাত্র প্রাথমিক পদক্ষেপ গাইড',
            'মাথাব্যথার ওষুধের সঠিক ব্যবহার',
            'মেডিক্যাল কলেজ নিউরোলজি ব্লকে জরুরি রেফারেল'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে সাশ্রয়ী খরচে স্নায়ুরোগীদের প্রাথমিক পরামর্শ ও দ্রুত সহায়তা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1010',
        name: 'ঘোড়াঘাট নিউরো & স্পাইন সেন্টার',
        degrees: 'MBBS, PGT (Neurology)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড নিউরো কেয়ার',
        phone: '01863-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোসার্জারি (Brain & Spine Surgeon) বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'কোমর ব্যথার স্পাইনাল বেল্ট ও থেরাপি পরামর্শ',
            'খিঁচুনি নিরোধক ওষুধ প্রয়োগ ও ফলোআপ',
            'মাথার দীর্ঘমেয়াদী স্ক্যান পর্যালোচনা'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে অভিজ্ঞ চিকিৎসক দ্বারা স্নায়ু ও মেরুদণ্ডের ব্যথার আধুনিক চিকিৎসা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'neu_1011',
        name: 'কাহারোল কান্তনগর নিউরো সেবা চেম্বার',
        degrees: 'স্নায়ুরোগ প্রাথমিক পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01954-445566',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'নিউরোলজি & স্নায়ুরোগ বিশেষজ্ঞ',
        experienceYears: 6,
        specialties: [
            'মাথা ব্যথা ও মাথা ঘোরার প্রাথমিক পর্যবেক্ষণ',
            'স্নায়ু শক্তিশালী রাখার ভিটামিন বি চার্ট',
            'জরুরি রেফারেন্স নির্দেশিকা'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাধারণ ও বয়স্ক রোগীদের জন্য সাশ্রয়ী স্নায়ুরোগ সেবা চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function NeurologyPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_NEUROLOGY_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল স্নায়ুরোগ সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchNeurologyServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/neurology?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_NEUROLOGY_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_NEUROLOGY_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNeurologyServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/neurology`, {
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
        const matchesCategory = selectedCategory === 'সকল স্নায়ুরোগ সেবা' || 
                                doc.serviceType === selectedCategory || 
                                (doc.serviceType && doc.serviceType.includes(selectedCategory)) ||
                                (selectedCategory && selectedCategory.includes(doc.serviceType));

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-indigo-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-purple-700">
                    <FiCheckCircle className="w-4 h-4 text-purple-300" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-purple-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-purple-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>নিউরোলজি বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiActivity className="w-4 h-4 text-purple-300" />
                        <span>দিনাজপুর জেলা প্রফেশনাল নিউরোলজি (Neurology), ব্রেইন & স্পাইন ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        নিউরোলজি (Neurologist) & ব্রেইন-স্পাইন বিশেষজ্ঞ ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-purple-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        মাইগ্রেন, ক্রনিক মাথাব্যথা, মৃগীরোগ, স্ট্রোক ও ব্রেইন প্যারালাইসিস, ডিজিটাল ইইজি (EEG) ল্যাব এবং নিউরোসার্জনদের চেম্বার সময়সূচী ও সরাসরি সিরিয়াল নম্বর।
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
                        {NEUROLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-purple-950 text-white shadow-md'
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
                        <span>উপলব্ধ নিউরোলজি ও স্নায়ুরোগ বিশেষজ্ঞ</span>
                        <span className="bg-purple-100 text-purple-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Neurology Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-purple-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">নিউরোলজি চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো নিউরোলজি বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-900 text-[10px] font-black border border-purple-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-purple-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-purple-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-purple-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-purple-50 text-purple-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-purple-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-purple-950 bg-purple-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-purple-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <NeurologyFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <NeurologyDetailModal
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
