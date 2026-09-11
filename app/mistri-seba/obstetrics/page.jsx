'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    FiSearch, FiMapPin, FiPhone, FiCheckCircle, 
    FiPlusCircle, FiArrowLeft, FiDollarSign, FiShield, FiClock, FiHeart
} from 'react-icons/fi';
import ObstetricsFormModal from '../../../src/features/obstetrics/components/ObstetricsFormModal';
import ObstetricsDetailModal from '../../../src/features/obstetrics/components/ObstetricsDetailModal';

const UPAZILAS = [
    'সকল উপজেলা', 'দিনাজপুর সদর', 'বীরগঞ্জ', 'পার্বতীপুর', 'ফুলবাড়ী',
    'নবাবগঞ্জ', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'ঘোড়াঘাট',
    'কাহারোল', 'খানসামা', 'বিরামপুর', 'হাকিমপুর'
];

const OBSTETRICS_CATEGORIES = [
    'সকল গর্ভধারণ সেবা',
    'গর্ভধারণ & গাইনি-প্রসূতি বিশেষজ্ঞ সার্জন',
    'হাই-রিস্ক প্রেগন্যান্সি & ম্যাটারনিটি কেয়ার',
    '৪ডি আল্ট্রাসনোগ্রাফি & ফিটাল মেডিসিন ক্লিনিক',
    'স্বাভাবিক প্রসব (Normal Delivery) & নরমাল ডেলিভারি সেন্টার',
    'বন্ধ্যাত্ব (Infertility) & গর্ভধারণ প্রস্তুতি কনসালটেন্ট'
];

const FALLBACK_OBSTETRICS_DATA = [
    {
        id: 'obs_1001',
        name: 'ডাঃ প্রফেসর মোসাঃ সুলতানা পারভীন (গর্ভধারণ ও প্রসূতি বিশেষজ্ঞ)',
        degrees: 'MBBS, FCPS (OBGYN), MS (Maternal Fetal Medicine - DU), Fellow (Infertility)',
        hospitalAffiliation: 'প্রফেসর & বিভাগীয় প্রধান (গাইনি ও প্রসূতি বিভাগ), দিনাজপুর এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01712-334455',
        alternatePhone: '01819-667788',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গর্ভধারণ & গাইনি-প্রসূতি বিশেষজ্ঞ সার্জন',
        experienceYears: 22,
        specialties: [
            'গর্ভধারণ পূর্ব প্রস্তুতি ও গর্ভকালীন নিয়মিত চেকআপ (ANC Care)',
            'হাই-রিস্ক প্রেগন্যান্সি ও গর্ভপাত রোধে বিশেষায়িত চিকিৎসা',
            'নরমাল ডেলিভারি মোটিভেশন ও পেইনলেস ডেলিভারি ব্যবস্থা'
        ],
        visitingFee: 800,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'মেডিক্যাল মোড়, দিনাজপুর মাদার & ফার্টিলিটি স্পেশালিস্ট হাসপাতাল, দিনাজপুর সদর',
        isAvailable: true,
        description: '২২ বছরের অভিজ্ঞ প্রখ্যাত গর্ভধারণ, গর্ভকালীন যত্ন ও নিরাপদ প্রসূতি বিশেষজ্ঞ চিকিৎসক।',
        workSampleImages: [
            'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80'
        ],
        status: 'approved'
    },
    {
        id: 'obs_1002',
        name: 'দিনাজপুর সেন্ট্রাল ম্যাটারনিটি & ৪ডি আল্ট্রাসাউন্ড সেন্টার',
        degrees: 'বিশেষায়িত গর্ভাবস্থা স্ক্রিনিং, ফিটাল হার্ট মনিটরিং (CTG) & গর্ভজাত শিশু কেয়ার',
        hospitalAffiliation: 'দিনাজপুর মাদার & চাইল্ড কেয়ার হাসপাতাল',
        phone: '01735-990011',
        alternatePhone: '01918-445566',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: '৪ডি আল্ট্রাসনোগ্রাফি & ফিটাল মেডিসিন ক্লিনিক',
        experienceYears: 18,
        specialties: [
            'কালার ডপলার & ৪ডি আল্ট্রাসাউন্ড ভ্রূণ বৃদ্ধি পরীক্ষা',
            'গর্ভবতী মায়েদের ২৪/৭ জরুরি নরমাল ডেলিভারি ওয়ার্ড',
            'গর্ভকালীন ডায়াবেটিস (GDM) ও উচ্চ রক্তচাপ ব্যবস্থাপনা'
        ],
        visitingFee: 600,
        chamberTime: '২৪ ঘণ্টা জরুরি ডেলিভারি ও পরীক্ষা (সকাল ৮:০০ - রাত ৯:০০ চেম্বার)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'হাসপাতাল রোড, ডায়াবেটিক হাসপাতালের বিপরীতে, দিনাজপুর সদর',
        isAvailable: true,
        description: 'গর্ভাবস্থার প্রথম মাস থেকে প্রসব পর্যন্ত আধুনিক আল্ট্রাসাউন্ড ও নিরাপদ মাতৃত্ব সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1003',
        name: 'ডাঃ শামিমা নাসরিন (হাই-রিস্ক প্রেগন্যান্সি বিশেষজ্ঞ)',
        degrees: 'MBBS, DGO, MCPS (OBGYN), Trained in Fetal Echocardiography',
        hospitalAffiliation: 'কনসালটেন্ট (প্রসূতিবিদ্যা), দিনাজপুর জেনারেল হাসপাতাল',
        phone: '01828-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হাই-রিস্ক প্রেগন্যান্সি & ম্যাটারনিটি কেয়ার',
        experienceYears: 15,
        specialties: [
            'বারবার গর্ভপাত (Recurrent Miscarriage) রোগীদের সফল চিকিৎসা',
            'গর্ভ ফুল নিচে থাকা (Placenta Previa) ও একলাম্পসিয়া প্রতিরোধ',
            'জমজ সন্তান গর্ভধারণে নিবিড় পর্যবেক্ষণ'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:৩০ - রাত ৮:০০ (বৃহস্পতিবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'দিনাজপুর সদর',
        address: 'পাহাড়পুর, মাদার কেয়ার চেম্বার, দিনাজপুর সদর',
        isAvailable: true,
        description: 'জটিল ও ঝুঁকিপূর্ণ গর্ভাবস্থায় মা ও অনাগত শিশুর সুরক্ষায় অভিজ্ঞ কনসালটেন্ট।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1004',
        name: 'বীরগঞ্জ নরমাল ডেলিভারি & ম্যাটারনিটি হোম',
        degrees: 'অভিজ্ঞ প্রসূতি সার্জন ও সার্টিফাইড মিডওয়াইফ টিম',
        hospitalAffiliation: 'বীরগঞ্জ রয়েল ম্যাটারনিটি সেন্টার',
        phone: '01748-334455',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্বাভাবিক প্রসব (Normal Delivery) & নরমাল ডেলিভারি সেন্টার',
        experienceYears: 12,
        specialties: [
            'ব্যথামুক্ত ও ভীতিহীন উপায়ে স্বাভাবিক ডেলিভারি সহায়তা',
            'গর্ভকালীন পুষ্টি ও ব্যায়ামের বিশেষ পরামর্শ',
            'প্রসব পরবর্তী মা ও নবজাতকের যত্ন (PNC Care)'
        ],
        visitingFee: 500,
        chamberTime: '২৪ ঘণ্টা খোলা (ডেলিভারি ইউনিট)',
        district: 'দিনাজপুর',
        upazila: 'বীরগঞ্জ',
        address: 'বীরগঞ্জ জিরো পয়েন্ট, নতুন বাসস্ট্যান্ড মোড়, দিনাজপুর',
        isAvailable: true,
        description: 'বীরগঞ্জে সিজার ছাড়াই নিরাপদ নরমাল প্রসব নিশ্চিতকরণে বিশ্বস্ত কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1005',
        name: 'ডাঃ ফারহানা ইয়াসমিন (বন্ধ্যাত্ব ও গর্ভধারণ পরামর্শক)',
        degrees: 'MBBS, FCPS (OBGYN), Diploma in Infertility & IVF (India)',
        hospitalAffiliation: 'সহকারী অধ্যাপক (গাইনি ও প্রসূতি), এম আব্দুর রহিম মেডিকেল কলেজ',
        phone: '01928-556677',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'বন্ধ্যাত্ব (Infertility) & গর্ভধারণ প্রস্তুতি কনসালটেন্ট',
        experienceYears: 14,
        specialties: [
            'দীর্ঘদিন সন্তান না হওয়া দম্পতিদের আধুনিক ইনফার্টিলিটি চিকিৎসা',
            'পলিকোনো ডিম্বাশয় (PCOS) ও হরমোনাল জটিলতায় সন্তান ধারণে সহায়তা',
            'ফলিকুলার ট্র্যাকিং (Follicular Study) ও ওভুলেশন মোটিভেশন'
        ],
        visitingFee: 700,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'পার্বতীপুর',
        address: 'পার্বতীপুর বাসস্ট্যান্ড মোড়, উইমেন হেলথ কেয়ার, দিনাজপুর',
        isAvailable: true,
        description: 'পার্বতীপুরে সন্তান গ্রহণে ইচ্ছুক দম্পতিদের বিজ্ঞানসম্মত ইনফার্টিলিটি গাইডলাইন।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1006',
        name: 'ফুলবাড়ী সানরাইজ প্রসূতি & গর্ভাবস্থা চেম্বার',
        degrees: 'MBBS, DGO (DU)',
        hospitalAffiliation: 'কনসালটেন্ট (গাইনি ও প্রসূতি), ফুলবাড়ী জেনারেল ক্লিনিক',
        phone: '01759-667788',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গর্ভধারণ & গাইনি-প্রসূতি специалист সার্জন',
        experienceYears: 11,
        specialties: [
            'গর্ভকালের প্রথম ৩ মাসের বমি ও শারীরিক দুর্বলতা সমাধান',
            'জরুরি সিজারিয়ান সেকশন (C-Section) অস্ত্রোপচার',
            'টিটেনাস (TT) ও গর্ভাবস্থার প্রয়োজনীয় ভ্যাকসিনেশন'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৩:৩০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'ফুলবাড়ী',
        address: 'ফুলবাড়ী নিমতলা মোড়, মাদার অ্যান্ড চাইল্ড ক্লিনিক, দিনাজপুর',
        isAvailable: true,
        description: 'ফুলবাড়ীতে গর্ভবতী মায়েদের নিয়মিত স্বাস্থ্য পরীক্ষা ও প্রসবকালীন সেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1007',
        name: 'নবাবগঞ্জ ম্যাটারনিটি & প্রেগন্যান্সি Point',
        degrees: 'গর্ভধারণ প্রাথমিক পর্যবেক্ষণ ও মিডওয়াইফারি ক্লিনিক',
        hospitalAffiliation: 'নবাবগঞ্জ হেলথ সেন্টার',
        phone: '01839-778899',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্বাভাবিক প্রসব (Normal Delivery) & নরমাল ডেলিভারি সেন্টার',
        experienceYears: 9,
        specialties: [
            'প্রেগন্যান্সি স্ট্রিপ টেস্ট ও গর্ভাবস্থা নিশ্চিতকরণ',
            'গর্ভবতী মায়েদের আয়রন, ক্যালসিয়াম ও ফলিক এসিড ডায়েট',
            'প্রসবের সম্ভাব্য তারিখ (EDD) নির্ণয়'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'নবাবগঞ্জ',
        address: 'নবাবগঞ্জ বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'নবাবগঞ্জে সাশ্রয়ী খরচে গর্ভবতী মায়েদের প্রাথমিক পরামর্শ ও প্রসূতি সহায়তা।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1008',
        name: 'বোচাগঞ্জ সেতাবগঞ্জ প্রেগন্যান্সি কেয়ার',
        degrees: 'MBBS, MCPS (OBGYN)',
        hospitalAffiliation: 'সিনিয়র স্পেশালিস্ট (প্রসূতি বিদ্যা), সেতাবগঞ্জ ডায়াগনস্টিক',
        phone: '01949-889900',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গর্ভধারণ & গাইনি-প্রসূতি специалист সার্জন',
        experienceYears: 13,
        specialties: [
            'গর্ভবতী মায়েদের রক্তস্বল্পতা (Anemia) নিরাময়ে স্যালাইন ও রক্ত পরিচালনা',
            'পানি কমে যাওয়া (Oligohydramnios) সমস্যার তাৎক্ষণিক যত্ন',
            'প্রসব পরবর্তী রক্তক্ষরণ (PPH) রোধে প্রাক প্রস্তুতি'
        ],
        visitingFee: 500,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)',
        district: 'দিনাজপুর',
        upazila: 'বোচাগঞ্জ',
        address: 'সেতাবগঞ্জ পৌর মার্কেট, বোচাগঞ্জ, দিনাজপুর',
        isAvailable: true,
        description: 'সেতাবগঞ্জে গর্ভধারণকালীন প্রতিটি ধাপের জন্য নির্ভরযোগ্য গাইনি-প্রসূতি ডাক্তার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1009',
        name: 'চিরিরবন্দর প্রেগন্যান্সি ফার্স্ট এইড পয়েন্ট',
        degrees: 'গর্ভকালীন প্রাথমিক সেবা ও পুষ্টি পরামর্শ কেন্দ্র',
        hospitalAffiliation: 'চিরিরবন্দর হেলথ সেন্টার',
        phone: '01769-990011',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80',
        serviceType: 'হাই-রিস্ক প্রেগন্যান্সি & ম্যাটারনিটি কেয়ার',
        experienceYears: 8,
        specialties: [
            'গর্ভবতী মায়েদের প্রেসার ও সুগার নিয়মিত রেকর্ড রাখা',
            'গর্ভের শিশুর নড়াচড়া গণনার প্রশিক্ষণ',
            'প্রসবের জন্য জরুরী ব্লাড ডোনার ব্যবস্থা গাইড'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'চিরিরবন্দর',
        address: 'চিরিরবন্দর রাণীরবন্দর বাজার, দিনাজপুর',
        isAvailable: true,
        description: 'চিরিরবন্দরে গর্ভবতী মা ও অনাগত শিশুর জন্য প্রয়োজনীয় জরুরি সহায়তা ও পরামর্শ।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1010',
        name: 'ঘোড়াঘাট মা ও শিশু গর্ভধারণ ক্লিনিক',
        degrees: 'MBBS, PGT (OBGYN)',
        hospitalAffiliation: 'ঘোড়াঘাট ডায়াগনস্টিক অ্যান্ড প্রসূতি কেয়ার',
        phone: '01859-001122',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
        serviceType: 'গর্ভধারণ & গাইনি-প্রসূতি специалист সার্জন',
        experienceYears: 10,
        specialties: [
            'গর্ভকালীন পায়ে পানি আসা ও প্রস্রাবের ইনফেকশন নিরাময়',
            'স্বাভাবিক প্রসবের জন্য পেলভিক এক্সারসাইজ দিকনির্দেশনা',
            'সিজারিয়ান সেকশনের সঠিক সিদ্ধান্ত প্রদান'
        ],
        visitingFee: 400,
        chamberTime: 'বিকাল ৪:০০ - রাত ৮:০০ (শনি ও মঙ্গলবার)',
        district: 'দিনাজপুর',
        upazila: 'ঘোড়াঘাট',
        address: 'ঘোড়াঘাট জিরো পয়েন্ট, দিনাজপুর',
        isAvailable: true,
        description: 'ঘোড়াঘাটে গর্ভকালীন সুস্থতা ও নিরাপদ সন্তান প্রসূতি সেবা চেম্বার।',
        workSampleImages: [],
        status: 'approved'
    },
    {
        id: 'obs_1011',
        name: 'কাহারোল কান্তনগর প্রসূতি সেবা চেম্বার',
        degrees: 'গর্ভধারণ প্রাথমিক পর্যবেক্ষণ কেন্দ্র',
        hospitalAffiliation: 'কাহারোল সেবা ডিজিটাল ল্যাব',
        phone: '01948-112233',
        alternatePhone: '',
        photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
        serviceType: 'স্বাভাবিক প্রসব (Normal Delivery) & নরমাল ডেলিভারি সেন্টার',
        experienceYears: 7,
        specialties: [
            'গর্ভবতী মায়ের রক্তের গ্রুপ ও হিমোগ্লোবিন পরীক্ষা পরামর্শ',
            'প্রসব বেদনা শুরু হলে তাৎক্ষণিক প্রাথমিক পদক্ষেপ',
            'নবজাতকের প্রথম দুধ (শালদুধ) পানের শিক্ষা'
        ],
        visitingFee: 300,
        chamberTime: 'সকাল ১০:০০ - রাত ৮:০০ (প্রতিদিন)',
        district: 'দিনাজপুর',
        upazila: 'কাহারোল',
        address: 'কাহারোল বাজার রোড, দিনাজপুর',
        isAvailable: true,
        description: 'কাহারোলে সাশ্রয়ী খরচে গর্ভবতী মা ও নতুন প্রসূতিদের বিশ্বস্ত চিকিৎসাসেবা কেন্দ্র।',
        workSampleImages: [],
        status: 'approved'
    }
];

export default function ObstetricsPublicPage() {
    const [doctorList, setDoctorList] = useState(FALLBACK_OBSTETRICS_DATA);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUpazila, setSelectedUpazila] = useState('সকল উপজেলা');
    const [selectedCategory, setSelectedCategory] = useState('সকল গর্ভধারণ সেবা');
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

    const fetchObstetricsServices = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${apiBaseUrl}/api/obstetrics?status=approved`);
            if (res.ok) {
                const data = await res.json();
                if (data.success && Array.isArray(data.data) && data.data.length > 0) {
                    setDoctorList(data.data);
                    setLoading(false);
                    return;
                }
            }
            setDoctorList(FALLBACK_OBSTETRICS_DATA);
        } catch (err) {
            setDoctorList(FALLBACK_OBSTETRICS_DATA);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchObstetricsServices();
    }, []);

    const handleFormSubmit = async (formData) => {
        try {
            setIsSubmitting(true);
            const res = await fetch(`${apiBaseUrl}/api/obstetrics`, {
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
        const matchesCategory = selectedCategory === 'সকল গর্ভধারণ সেবা' || doc.serviceType === selectedCategory;

        return matchesSearch && matchesUpazila && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-slate-50/50 pb-16">
            
            {/* Toast Banner */}
            {toastMessage && (
                <div className="fixed top-5 right-5 z-50 bg-rose-950 text-white px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 border border-rose-700">
                    <FiCheckCircle className="w-4 h-4 text-rose-300" />
                    <span>{toastMessage}</span>
                </div>
            )}

            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-gray-200/80 sticky top-0 z-30 backdrop-blur-md bg-white/90">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
                    <Link 
                        href="/mistri-seba" 
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-rose-900 transition-colors text-xs font-bold bg-gray-100/80 hover:bg-gray-200/80 px-3.5 py-2 rounded-xl"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        <span>সেবা ডিরেক্টরিতে ফিরে যান</span>
                    </Link>

                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="inline-flex items-center space-x-2 bg-rose-950 hover:bg-slate-900 text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-all"
                    >
                        <FiPlusCircle className="w-4 h-4" />
                        <span>গর্ভধারণ & প্রসূতি বিশেষজ্ঞ যুক্ত করুন</span>
                    </button>
                </div>
            </div>

            {/* Hero Header */}
            <div className="bg-gradient-to-r from-rose-950 via-pink-950 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-500/20 via-transparent to-transparent pointer-events-none" />
                
                <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white/90 text-xs font-bold">
                        <FiHeart className="w-4 h-4 text-rose-300" />
                        <span>দিনাজপুর জেলা গর্ভধারণ, গর্ভকালীন যত্ন & প্রসূতি সেবা ডিরেক্টরি</span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                        গর্ভধারণ ও প্রসূতি বিদ্যা (Pregnancy & Maternity Specialist) ডিরেক্টরি
                    </h1>
                    
                    <p className="text-xs sm:text-sm text-rose-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
                        গর্ভধারণ পূর্ব প্রস্তুতি, গর্ভাবস্থায় নিয়মিত রক্ত ও আল্ট্রাসাউন্ড চেকআপ (ANC), হাই-রিস্ক প্রেগন্যান্সি কেয়ার, নরমাল ডেলিভারি সেন্টার ও প্রসূতি সার্জনদের তথ্য ও সরাসরি যোগাযোগের নম্বর।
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
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-md"
                            />
                        </div>

                        <div className="sm:col-span-5">
                            <select
                                value={selectedUpazila}
                                onChange={(e) => setSelectedUpazila(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-md cursor-pointer"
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
                        {OBSTETRICS_CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-rose-950 text-white shadow-md'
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
                        <span>উপলব্ধ গর্ভধারণ ও প্রসূতি বিশেষজ্ঞ</span>
                        <span className="bg-rose-100 text-rose-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                            {filteredList.length} জন
                        </span>
                    </h2>
                </div>

                {/* Grid of Obstetrics Providers */}
                {loading ? (
                    <div className="text-center py-16">
                        <div className="animate-spin w-8 h-8 border-4 border-rose-900 border-t-transparent rounded-full mx-auto mb-3" />
                        <p className="text-xs font-bold text-gray-500">গর্ভধারণ চিকিৎসকদের তথ্য লোড হচ্ছে...</p>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-gray-200/80 shadow-xs">
                        <FiShield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-sm font-black text-gray-700 mb-1">কোনো গর্ভধারণ বিশেষজ্ঞ পাওয়া যায়নি</h3>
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
                                            src={doc.photo || 'https://images.unsplash.com/photo-1594824813571-24a69c100d37?auto=format&fit=crop&w=600&q=80'} 
                                            alt={doc.name}
                                            className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                        />
                                        <div className="space-y-1 min-w-0 flex-1">
                                            <div className="flex items-center space-x-2">
                                                <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-900 text-[10px] font-black border border-rose-100">
                                                    {doc.experienceYears} বছর অভিজ্ঞতা
                                                </span>
                                            </div>
                                            <h3 className="text-sm font-black text-gray-900 truncate group-hover:text-rose-800 transition-colors">
                                                {doc.name}
                                            </h3>
                                            {doc.degrees && (
                                                <p className="text-[11px] font-bold text-gray-500 truncate">
                                                    {doc.degrees}
                                                </p>
                                            )}
                                            <p className="text-[11px] font-extrabold text-rose-900 truncate">
                                                {doc.serviceType}
                                            </p>
                                            <p className="text-xs text-gray-500 font-bold flex items-center space-x-1">
                                                <FiMapPin className="text-rose-700 w-3 h-3 flex-shrink-0" />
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
                                                <span className="px-2 py-1 rounded-xl bg-rose-50 text-rose-900 text-[10px] font-black">
                                                    +{doc.specialties.length - 3} আরও
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Wage / Rate */}
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                                        <span className="text-gray-500 font-bold flex items-center space-x-1">
                                            <FiDollarSign className="text-rose-700 w-3.5 h-3.5" />
                                            <span>ভিজিটিং ফি:</span>
                                        </span>
                                        <span className="font-extrabold text-rose-950 bg-rose-50 px-2.5 py-1 rounded-xl">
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
                                        className="w-full py-2.5 px-3 rounded-xl bg-rose-950 hover:bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-sm transition-colors"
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
            <ObstetricsFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                isSubmitting={isSubmitting}
            />

            <ObstetricsDetailModal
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
