'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiActivity
} from 'react-icons/fi';
import OncologyFormModal from '../../../src/features/oncology/components/OncologyFormModal';
import OncologyDetailModal from '../../../src/features/oncology/components/OncologyDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const ONCOLOGY_CATEGORIES = [
    'সকল ক্যান্সার সেবা',
    'মেডিকেল অনকোলজি & ক্যান্সার বিশেষজ্ঞ',
    'কিমোথেরাপি & অনকোলজি ডে-কেয়ার সেন্টার',
    'সার্জিক্যাল অনকোলজি (ক্যান্সার সার্জন)',
    'রেডিয়েশন থেরাপি & রেডিওথেরাপি ল্যাব',
    'ক্যান্সার স্ক্রিনিং & বায়োপসি সেন্টার',
    'প্যালিয়েটিভ & ব্লাড ক্যান্সার (Leukemia) কেয়ার'
];

const FALLBACK_ONCOLOGY_DATA = [
    {
        id: 'onc_1001',
        name: 'ডাঃ প্রফেসর মোঃ আনোয়ারুল ইসলাম (অনকোলজি বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS (Radiotherapy), MD (Radiation Oncology - BSMMU), Fellow (WHO Oncology)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (অনকোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01711-889900',
        alternatePhone: '01819-112233',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মেডিকেল অনকোলজি & ক্যান্সার বিশেষজ্ঞ',
        experienceYears: 24,
        specialties: [
            'ফুসফুস, স্তন (Breast Cancer) ও পাকস্থলীর ক্যান্সারের আধুনিক কিমোথেরাপি',
            'রেডিয়েশন থেরাপি & রেডিওথেরাপি চিকিৎসা পরিকল্পনা',
            'ক্যান্সার টিউমার নিরাময় ও প্যালিয়েটিভ কেয়ার (Palliative Care)'
        ],
        visitingFee: 1000,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর ক্যান্সার & অনকোলজি সেন্টার (২য় তলা), দিনাজপুর সদর',
        isAvailable: true,
        description: '২৪ বছরের অভিজ্ঞ সিনিয়র অনকোলজিস্ট। স্তন, ফুসফুস ও জরায়ুমুখের ক্যান্সারের আধুনিক টার্গেটেড থেরাপি ও কিমোথেরাপির ক্ষেত্রে সুনামধন্য বিশেষজ্ঞ।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'onc_1002',
        name: 'দিনাজপুর ডে-কেয়ার কিমোথেরাপি & অনকোলজি সেন্টার',
        degrees: 'আধুনিক কম্পিউটারাইজড কিমো ডাইনামিক ইনফিউশন & অনকোলজি ডে কেয়ার ল্যাব',
        hospitalAffiliation: 'দিনাজপুর ক্যান্সার সাপোর্ট এন্ড রিসার্চ ইন্সটিটিউট',
        phone: '01739-445566',
        alternatePhone: '01919-778899',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'কিমোথেরাপি & অনকোলজি ডে-কেয়ার সেন্টার',
        experienceYears: 15,
        specialties: [
            'নিরাপদ ও সুনিয়ন্ত্রিত কিমোথেরাপি ইনফিউশন সেবা',
            'কিমোথেরাপি পরবর্তী পার্শপ্রতিক্রিয়া ও বমি বমি ভাব উপশম ব্যবস্থাপনা',
            'পোর্ট-এ-ক্যাথ (Port-a-Cath) ও সেন্ট্রাল লাইন কেয়ার'
        ],
        visitingFee: 800,
        chamberTime: 'সকাল ৮:৩০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'জেল রোড, ক্যান্সার কেয়ার টাওয়ার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'ক্যান্সার রোগীদের স্বাচ্ছন্দ্যদায়ক পরিবেশে ডে-কেয়ার কিমোথেরাপি প্রদানের দিনাজপুর জেলার সর্বাধুনিক ও নিরাপদ কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1003',
        name: 'ডাঃ মোসাম্মৎ নাজমুন নাহার (সার্জিক্যাল অনকোলজিস্ট)',
        degrees: 'MBBS, MS (Surgical Oncology - BSMMU), FCPS (Surgery)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (সার্জিক্যাল অনকোলজি), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01831-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সার্জিক্যাল অনকোলজি (ক্যান্সার সার্জন)',
        experienceYears: 16,
        specialties: [
            'স্তন ক্যানসারের ব্রেস্ট কনজারভিং সার্জারি ও মাস্টেকটমি',
            'জরায়ু ও ডিম্বাশয়ের (Ovarian & Uterine Cancer) জটিল অস্ত্রোপচার',
            'পাকস্থলী ও কোলন ক্যান্সার ল্যাপারোস্কোপিক সার্জারি'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, ক্যান্সার সার্জারি চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'স্তন ও জরায়ু ক্যান্সারের সফল অস্ত্রোপচারে অভিজ্ঞ প্রখ্যাত নারী সার্জিক্যাল অনকোলজিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1004',
        name: 'ডাঃ তৌহিদ হাসান (রেডিয়েশন অনকোলজি বিশেষজ্ঞ)',
        degrees: 'MBBS (RU), MD (Radiation Oncology - BSMMU)',
        hospitalAffiliation: 'কনসালটেন্ট (অনকোলজি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01712-112233',
        alternatePhone: '01912-445566',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'রেডিয়েশন থেরাপি & রেডিওথেরাপি ল্যাব',
        experienceYears: 12,
        specialties: [
            'হেড-নেক (নাক, কান, গলা, মুখ) ক্যান্সারের সুনির্দিষ্ট রেডিওথেরাপি',
            'প্রোস্টেট ও মূত্রথলির ক্যান্সারের ইমপ্লান্ট রেডিওথেরাপি গাইডেন্স',
            'ইমিউনোথেরাপি ও অনকোলজি টার্গেটেড থেরাপি'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৩:৩০ - সন্ধ্যা ৭:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ বাসস্ট্যান্ড, অনকোলজি সেবামূল কেয়ার, বীরগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'রেডিওথেরাপি ও ব্র্যাকিথেরাপির নিখুঁত প্ল্যানিংয়ে অভিজ্ঞ অনকোলজি বিশেষজ্ঞ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1005',
        name: 'দিনাজপুর প্রারম্ভিক ক্যান্সার স্ক্রিনিং & ব্র্যাকেট ল্যাব',
        degrees: 'ম্যামোগ্রাফি, প্যাচ টেস্ট, এফএনএসি (FNAC) & মলিকুলার বায়োপসি সেন্টার',
        hospitalAffiliation: 'দিনাজপুর উইমেনস কেয়ার & ক্যান্সার স্ক্রিনিং সেন্টার',
        phone: '01755-443322',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্যান্সার স্ক্রিনিং & বায়োপসি সেন্টার',
        experienceYears: 13,
        specialties: [
            'জরায়ুমুখের ক্যান্সার সনাক্তকরণে প্যাপ স্মিয়ার (Pap Smear) ও VIA টেস্ট',
            'স্তন ক্যান্সারের ডিজিটাল ম্যামোগ্রাফি ও আল্ট্রাসাউন্ড',
            'টিউমার মার্কার (CEA, CA-125, PSA) রক্ত পরীক্ষা'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৫:০০ - রাত ৯:০০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'নতুন বাজার, স্ক্রিনিং টাওয়ার, পার্বতীপুর, দিনাজপুর',
        isAvailable: true,
        description: 'প্রাথমিক পর্যায়েই ক্যান্সার সনাক্তকরণের আধুনিক বায়োপসি ও ম্যামোগ্রাফি সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1006',
        name: 'ডাঃ মোসাঃ শাহিনা আক্তার (গাইনি অনকোলজিস্ট)',
        degrees: 'MBBS, FCPS (OBGYN), Fellowship in Gynecological Oncology (Tata Cancer Hospital)',
        hospitalAffiliation: 'সহযোগী অধ্যাপক (গাইনি অনকোলজি), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01822-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মেডিকেল অনকোলজি & ক্যান্সার বিশেষজ্ঞ',
        experienceYears: 17,
        specialties: [
            'নারীদের জরায়ু, সার্ভিক্স ও ওভারিয়ান ক্যান্সারের কিমোথেরাপি',
            'এইচপিভি (HPV) ভাইরাস ও সার্ভিক্যাল ক্যান্সার প্রতিরোধ টিকাদান',
            'গর্ভকালীন ক্যান্সার ব্যবস্থাপনা'
        ],
        visitingFee: 900,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, উইমেন ক্যান্সার সেন্টার, ফুলবাড়ী, দিনাজপুর',
        isAvailable: true,
        description: 'নারীদের প্রজননতন্ত্রের ক্যান্সার চিকিৎসায় আন্তর্জাতিক প্রশিক্ষণপ্রাপ্ত বিশেষজ্ঞ গাইনি অনকোলজিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1007',
        name: 'ডাঃ মোঃ রফিকুল ইসলাম (হেমাটো-অনকোলজিস্ট)',
        degrees: 'MBBS, MD (Hematology & Blood Cancer - BSMMU), FCPS (Medicine)',
        hospitalAffiliation: 'রক্তরোগ ও ব্লাড ক্যান্সার বিশেষজ্ঞ, এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01744-990011',
        alternatePhone: '01944-556677',
        photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
        serviceType: 'প্যালিয়েটিভ & ব্লাড ক্যান্সার (Leukemia) কেয়ার',
        experienceYears: 14,
        specialties: [
            'লিউকেমিয়া (Leukemia), লিম্ফোমা (Lymphoma) ও মাইলোমা চিকিৎসা',
            'বোন ম্যারো বায়োপসি (Bone Marrow Biopsy) ও সেল অ্যাসেসমেন্ট',
            'রক্তাল্পতা ও প্লেটলেট ঘাটতির কিমোথেরাপিউটিক ম্যানেজমেন্ট'
        ],
        visitingFee: 850,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:৩০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল রোড, হেমাটোলজি & ক্যান্সার সেন্টার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'ব্লাড ক্যান্সার, লিউকেমিয়া ও বোন ম্যারো চিকিৎসায় দিনাজপুরের অন্যতম প্রখ্যাত হেমাটো-অনকোলজিস্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1008',
        name: 'নবাবগঞ্জ প্যালিয়েটিভ & ক্যান্সার কেয়ার সেন্টার',
        degrees: 'ক্যান্সার ব্যথানাশক (Pain Management) & প্যালিয়েটিভ কেয়ার ইউনিট',
        hospitalAffiliation: 'নবাবগঞ্জ সেন্ট্রাল ক্যান্সার কেয়ার',
        phone: '01788-554433',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
        serviceType: 'প্যালিয়েটিভ & ব্লাড ক্যান্সার (Leukemia) কেয়ার',
        experienceYears: 10,
        specialties: [
            'শেষ পর্যায়ের ক্যান্সার রোগীদের যন্ত্রণা উপশম (Cancer Pain Management)',
            'হোম-বেসড প্যালিয়েটিভ নার্সিং সেবা ও অক্সিজেন সাপোর্ট',
            'ক্যান্সার রোগী ও স্বজনদের মানসিক কাউন্সিলিং'
        ],
        visitingFee: 600,
        chamberTime: 'সকাল ৯:০০ - সন্ধ্যা ৬:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, প্যালিয়েটিভ প্লাজা, নবাবগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'ক্যান্সার আক্রান্ত রোগীদের যন্ত্রণা লাঘব ও জীবনযাত্রার মান বৃদ্ধিতে বিশেষায়িত প্যালিয়েটিভ সেন্টার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1009',
        name: 'বোচাগঞ্জ থাইরয়েড & স্কিন ক্যান্সার কেয়ার',
        degrees: 'মেলানোমা, স্কিন ক্যান্সার & থাইরয়েড অনকোলজি চেম্বার',
        hospitalAffiliation: 'সেতাবগঞ্জ কেয়ার কমপ্লেক্স',
        phone: '01811-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
        serviceType: 'ক্যান্সার স্ক্রিনিং & বায়োপসি সেন্টার',
        experienceYears: 11,
        specialties: [
            'থাইরয়েড গ্ল্যান্ডের ক্যান্সার সনাক্তকরণ ও রেডিওআইসোটোপ সাপোর্ট',
            'ত্বকের ক্যান্সার (Skin Cancer) ও তিলের পরিবর্তন পর্যবেক্ষণ',
            'টিউমার বায়োপসি ও সাইটোপ্যাথোলজি'
        ],
        visitingFee: 600,
        chamberTime: 'বিকাল ৩:০০ - রাত ৭:৩০ (রবিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ বড় মাঠ সংলগ্ন, কেয়ার প্লাজা, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'ত্বক ও থাইরয়েডের টিউমার চিকিৎসায় সহায়ক অনকোলজি ডায়াগনস্টিক চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1010',
        name: 'বিরামপুর সার্জিক্যাল অনকোলজি & বায়োপসি পয়েন্ট',
        degrees: 'ক্যান্সার সার্জারি, লিম্ফ নোড বায়োপসি & ওরাল অনকোলজি চেম্বার',
        hospitalAffiliation: 'বিরামপুর মডেল অনকোলজি সেন্টার',
        phone: '01719-223344',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'সার্জিক্যাল অনকোলজি (ক্যান্সার সার্জন)',
        experienceYears: 13,
        specialties: [
            'মুখের ক্যান্সার (Oral Cancer) ও মাড়ির টিউমার সার্জারি',
            'লিম্ফ নোড বা গুটলির বায়োপসি সনাক্তকরণ',
            'পাকস্থলী ও পিত্তথলির ক্যান্সার স্ক্রিনিং'
        ],
        visitingFee: 700,
        chamberTime: 'সকাল ১০:০০ - বিকাল ৫:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বিরামপুর',
        address: 'বিরামপুর বাসস্ট্যান্ড রোড, কেয়ার বিল্ডিং, বিরামপুর, দিনাজপুর',
        isAvailable: true,
        description: 'দক্ষিণাঞ্চলের ক্যান্সার রোগীদের সার্জারি পরবর্তী ফলোআপ ও বায়োপসির নির্ভরযোগ্য কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'onc_1011',
        name: 'চিরিরবন্দর পেডিয়াট্রিক অনকোলজি & ব্লাড হেলথ',
        degrees: 'শিশু ক্যান্সার, চাইল্ড কিমোথেরাপি & থ্যালাসেমিয়া সেন্টার',
        hospitalAffiliation: 'চিরিরবন্দর শিশু অনকোলজি একাডেমি',
        phone: '01855-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'মেডিকেল অনকোলজি & ক্যান্সার বিশেষজ্ঞ',
        experienceYears: 9,
        specialties: [
            'শিশুদের লিউকেমিয়া ও ব্রেইন টিউমার চিকিৎসা',
            'থ্যালাসেমিয়া ও রক্তের ক্যান্সার কাউন্সিলিং',
            'শিশু রোগীদের কিমোথেরাপিউটিক যত্ন'
        ],
        visitingFee: 650,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (সোম ও শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রেলগেট মোড়, অনকোলজি ভবন, চিরিরবন্দর, দিনাজপুর',
        isAvailable: true,
        description: 'শিশুদের রক্ত ও ক্যান্সারজনিত রোগের চিকিৎসায় বিশেষায়িত পেডিয়াট্রিক অনকোলজি কেয়ার।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function OncologyPublicPage() {
    const [specialists, setSpecialists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল ক্যান্সার সেবা');
    const [selectedSpecialist, setSelectedSpecialist] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const fetchSpecialists = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/oncology');
                const data = await res.json();
                if (data.success && data.data && data.data.length > 0) {
                    setSpecialists(data.data);
                } else {
                    setSpecialists(FALLBACK_ONCOLOGY_DATA);
                }
            } catch (err) {
                console.error('Error fetching oncology services:', err);
                setSpecialists(FALLBACK_ONCOLOGY_DATA);
            } finally {
                setLoading(false);
            }
        };
        fetchSpecialists();
    }, []);

    const filteredSpecialists = specialists.filter(item => {
        const matchesSearch = (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.degrees || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.serviceType || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.address || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.specialties || []).some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
            
        const matchesUpazila = selectedUpazila === 'সকল উপজেলা' || item.upazila === selectedUpazila;
        const matchesCategory = selectedCategory === 'সকল ক্যান্সার সেবা' || item.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
            {/* Header Banner */}
            <div className="relative bg-gradient-to-r from-rose-950 via-crimson-950 to-slate-900 border-b border-rose-800/40 pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <Link 
                            href="/" 
                            className="inline-flex items-center text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors bg-rose-950/60 border border-rose-800/50 px-3 py-1.5 rounded-lg"
                        >
                            <FiArrowLeft className="mr-2" /> হোমপেজে ফিরুন
                        </Link>
                        
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="inline-flex items-center text-sm font-semibold bg-gradient-to-r from-rose-600 to-crimson-600 hover:from-rose-500 hover:to-crimson-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-rose-950 transition-all duration-200 hover:scale-[1.02]"
                        >
                            <FiPlusCircle className="mr-2 text-lg" /> অনকোলজিস্ট / ক্যানসার সেন্টার যুক্ত করুন
                        </button>
                    </div>

                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center justify-center p-3 bg-rose-900/40 rounded-2xl border border-rose-700/40 text-rose-400 mb-4 shadow-inner">
                            <FiActivity className="text-3xl text-rose-400" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                            দিনাজপুর <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-400 via-rose-300 to-red-200">ক্যান্সার & অনকোলজি সেবা</span> ডিরেক্টরি
                        </h1>
                        <p className="text-slate-300 text-base sm:text-lg">
                            মেডিকেল অনকোলজিস্ট, ক্যান্সার সার্জন, কিমোথেরাপি ইনফিউশন ডে-কেয়ার, রেডিওথেরাপি বিশেষজ্ঞ এবং ক্যান্সার স্ক্রিনিং সেন্টারসমূহের তালিকা।
                        </p>
                    </div>
                </div>
            </div>

            {/* Filter & Search Bar Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
                <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl shadow-black/50">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <input
                                type="text"
                                placeholder="নাম, ডিগ্রি বা সেবা দিয়ে খুঁজুন..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-sm transition-all"
                            />
                        </div>

                        {/* Upazila Selector */}
                        <div className="relative">
                            <FiMapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {UPAZILAS.map((upz) => (
                                    <option key={upz} value={upz} className="bg-slate-900 text-slate-200">
                                        {upz}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Category Selector Dropdown */}
                        <div className="relative">
                            <FiShield className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-slate-200 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-sm transition-all appearance-none cursor-pointer"
                            >
                                {ONCOLOGY_CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-800">
                        {ONCOLOGY_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-rose-600 text-white shadow-md shadow-rose-950'
                                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-400 text-sm">
                        মোট প্রদর্শিত অনকোলজি সেবা: <span className="text-rose-400 font-bold">{filteredSpecialists.length}</span> টি
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 animate-pulse h-64">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-slate-800 rounded-xl"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                                        <div className="h-3 bg-slate-800 rounded w-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : filteredSpecialists.length === 0 ? (
                    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center max-w-md mx-auto my-12">
                        <FiActivity className="text-4xl text-slate-600 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-slate-300 mb-1">কোনো ক্যান্সার সেবা খুঁজে পাওয়া যায়নি</h3>
                        <p className="text-slate-500 text-sm mb-4">অনুগ্রহ করে আপনার অনুসন্ধানের ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedUpazila('সকল উপজেলা'); setSelectedCategory('সকল ক্যান্সার সেবা'); }}
                            className="text-xs bg-rose-950 text-rose-400 border border-rose-800 px-4 py-2 rounded-lg hover:bg-rose-900 transition-colors"
                        >
                            ফিল্টার রিসেট করুন
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredSpecialists.map((item) => (
                            <div
                                key={item._id || item.id}
                                className="bg-slate-900/90 border border-slate-800/80 hover:border-rose-500/50 rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Header & Avatar */}
                                    <div className="flex items-start gap-4 mb-4">
                                        <img
                                            src={item.photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80'}
                                            alt={item.name}
                                            className="w-16 h-16 rounded-xl object-cover border border-rose-700/50 bg-slate-950 flex-shrink-0"
                                        />
                                        <div className="overflow-hidden">
                                            <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-950 text-rose-300 border border-rose-800/60 mb-1">
                                                {item.serviceType}
                                            </div>
                                            <h3 className="text-base font-bold text-slate-100 group-hover:text-rose-400 transition-colors truncate">
                                                {item.name}
                                            </h3>
                                            <p className="text-xs text-slate-400 line-clamp-1">{item.degrees}</p>
                                        </div>
                                    </div>

                                    {/* Info Pills */}
                                    <div className="space-y-2 text-xs text-slate-300 mb-4 bg-slate-950/60 p-3 rounded-xl border border-slate-800/50">
                                        {item.hospitalAffiliation && (
                                            <p className="line-clamp-1">
                                                <span className="text-slate-400">কর্মস্থল:</span> {item.hospitalAffiliation}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <span className="flex items-center text-slate-400">
                                                <FiMapPin className="mr-1 text-rose-400" /> {item.upazila}
                                            </span>
                                            {item.experienceYears && (
                                                <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                                                    অভিজ্ঞতা: {item.experienceYears} বছর
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
                                            <span className="flex items-center text-slate-300 font-semibold">
                                                <FiDollarSign className="text-rose-400" /> ফি: ৳{item.visitingFee}
                                            </span>
                                            <span className="flex items-center text-slate-400 text-[11px]">
                                                <FiClock className="mr-1 text-rose-400" /> {item.chamberTime}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Specialties tags */}
                                    {item.specialties && item.specialties.length > 0 && (
                                        <div className="mb-4">
                                            <p className="text-[11px] font-semibold text-slate-400 mb-1.5">বিশেষায়িত সেবাসমূহ:</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {item.specialties.slice(0, 3).map((spec, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="text-[11px] bg-slate-800/90 text-rose-300 px-2 py-0.5 rounded border border-slate-700/60 truncate max-w-full"
                                                    >
                                                        ✓ {spec}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                                    <button
                                        onClick={() => setSelectedSpecialist(item)}
                                        className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl transition-all text-center border border-slate-700/50"
                                    >
                                        বিস্তারিত দেখুন
                                    </button>
                                    <a
                                        href={`tel:${item.phone}`}
                                        className="flex-1 bg-gradient-to-r from-rose-600 to-crimson-600 hover:from-rose-500 hover:to-crimson-500 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-rose-950"
                                    >
                                        <FiPhone className="text-xs" /> কল করুন
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            {selectedSpecialist && (
                <OncologyDetailModal
                    specialist={selectedSpecialist}
                    onClose={() => setSelectedSpecialist(null)}
                />
            )}

            {isFormOpen && (
                <OncologyFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSuccess={() => {
                        setIsFormOpen(false);
                        // Refresh data after addition
                        fetch('http://localhost:5000/api/oncology')
                            .then(res => res.json())
                            .then(data => {
                                if (data.success && data.data && data.data.length > 0) {
                                    setSpecialists(data.data);
                                }
                            })
                            .catch(err => console.error(err));
                    }}
                />
            )}
        </div>
    );
}
